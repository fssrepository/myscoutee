import { assertUi as openDemoSelector } from '../../entry/demo-selector/assert.mjs';
import { randomUUID } from 'node:crypto';
import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { createHttpClient } from '@fssrepository/myscoutee-e2e/shared/http.mjs';
import {
  applyCurrentDemoSessionHeaders, clickDemoUser, closeExplanationPopupEventually, openNavigatorMenu, performDemoLogin, settleFirstRunOverlays, waitForBackendUiWindow
} from '@fssrepository/myscoutee-e2e/functional/ui/lib/ui-contracts.mjs';

const requests = 'button[data-guide-control="chat-requests"]';
const popup = 'app-chat-requests-popup';
const list = '.activities-popup .smart-list';
const rows = popup + ' [data-single-row-id]';

async function setAdvanced(page, advanced) {
  await openNavigatorMenu(page);
  await page.evaluate(value => {
    const input = document.querySelector('[data-guide-field="interface-mode"] input');
    input.value = value ? '1' : '0';
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }, advanced);
  await page.waitFor('saved interface mode', () => page.evaluate(value =>
    document.querySelector('.interface-mode')?.classList.contains('is-advanced') === value, advanced));
}

async function openChats(page) {
  await closeExplanationPopupEventually(page, 3000);
  await page.clickVisible('app-home-header [data-guide-item="home-chat"]');
  await page.waitForSelector(requests);
  await closeExplanationPopupEventually(page, 3000);
}

async function listState(page) {
  return page.evaluate(selector => {
    const list = document.querySelector(selector);
    return {
      top: list.scrollTop,
      filters: Array.from(document.querySelectorAll('button[aria-label="Open Chats"],button[aria-label="Open Event"]'),
        button => button.innerText)
    };
  }, list);
}

function channelReads(page) {
  return page.network.filter(entry => entry.url.includes('/api/activities/chats/page')).length;
}

async function waitForCount(page, count) {
  await page.waitFor('pending chat count ' + count, async () =>
    page.evaluate(({ selector, count }) => {
      const button = document.querySelector(selector);
      return !!button && Number(button.querySelector('.ui-popup__action-counter')?.textContent ?? 0) === count;
    }, { selector: requests, count }), 45000);
}

export async function assertUi({ page, ctx, request, newIsolatedRecordedPage }) {
  await openDemoSelector({ page });
  await clickDemoUser(page, request.userId, 30000);
  await page.waitForUrlPath('/game', 30000);
  await settleFirstRunOverlays(page, { timeoutMs: 30000 });
  const account = await applyCurrentDemoSessionHeaders(page);
  await setAdvanced(page, true);
  try {
    await checkDecisions({ page, ctx, request, newIsolatedRecordedPage, account });
  } finally {
    if (await page.isSelectorVisible('button[aria-label="Close activities"]')) {
      await page.click('button[aria-label="Close activities"]');
    }
    await setAdvanced(page, false);
  }
}

async function checkDecisions({ page, ctx, request, newIsolatedRecordedPage, account }) {
  await openChats(page);
  await page.click('button[aria-label="Open All"]');
  await page.click('[data-guide-item="chat-context:event"]');
  await page.waitForSelector('button[aria-label="Open Event"]');
  await page.waitFor('scrollable event chats', () => page.evaluate(selector => {
    const list = document.querySelector(selector);
    return list && list.scrollHeight > list.clientHeight + 300;
  }, list));
  await page.evaluate(selector => { document.querySelector(selector).scrollTop = 300; }, list);
  await waitForBackendUiWindow(page, '.activities-popup');
  const other = await newIsolatedRecordedPage('decision');
  await performDemoLogin(other, {
    userId: account.userId, timeoutMs: 60000,
    geolocation: request.geolocation
  });
  const session = await applyCurrentDemoSessionHeaders(other);
  assert(session.userId === account.userId && session.sessionId !== account.sessionId, 'Expected two sessions for one recipient');
  await openChats(other);
  const before = await listState(page);
  const initial = await page.evaluate(selector =>
    Number(document.querySelector(selector)?.querySelector('.ui-popup__action-counter')?.textContent ?? 0), requests);
  assert(before.top > 0 && before.filters.length === 2, 'Expected a scrolled Event list', before);

  const sender = createHttpClient({ baseUrl: ctx.baseUrl, defaultHeaders: {
    'X-App-Session-Kind': 'demo', 'X-Demo-User-Id': '9f3b3f085e23af6c89dbc432'
  } });
  for (const action of ['remove', 'accept']) {
    const message = 'Chat request ' + randomUUID();
    await sender.post('/api/activities/events/members/invite', {
      json: { owner: { ownerType: 'chat', ownerId: randomUUID() },
        userIds: [account.userId, 'b29df68956f3fe15e04558de'], message },
      expectedStatus: 200
    });
    await Promise.all([waitForCount(page, initial + 1), waitForCount(other, initial + 1)]);
    for (const browser of [page, other]) {
      const reads = channelReads(browser);
      await browser.click(requests);
      await browser.waitForSelector(rows);
      assert(channelReads(browser) === reads, 'Opening Requests should not read the channel list');
      const texts = await browser.evaluate(selector => Array.from(document.querySelectorAll(selector), el => el.innerText), rows);
      assert(texts.filter(text => text.includes(message)).length === 1, 'Expected one new request', texts);
    }
    const rowIndex = await other.evaluate(({ rows, message }) =>
      Array.from(document.querySelectorAll(rows)).findIndex(row => row.innerText.includes(message)), { rows, message });
    await other.evaluate(({ rows, rowIndex }) =>
      document.querySelectorAll(rows)[rowIndex].querySelector('.ui-single-row__menu-trigger').click(), { rows, rowIndex });
    const menu = '.app-menu-outlet--open button[data-guide-item]';
    await other.waitForSelector(menu);
    const actions = await other.evaluate(selector => Array.from(document.querySelectorAll(selector), el => el.dataset.guideItem), menu);
    assert(actions.sort().join(',') === 'accept,remove', 'Expected only Accept and Reject', actions);
    await other.click(menu + '[data-guide-item="' + action + '"]');
    await other.click('.dialog-actions-menu [data-guide-item="confirm"]');
    for (const browser of [other, page]) {
      await browser.waitFor('request resolved', () => browser.evaluate(({ rows, message }) =>
        !Array.from(document.querySelectorAll(rows)).some(row => row.innerText.includes(message)), { rows, message }), 45000);
      await browser.click(popup + ' [data-guide-control="close"]');
      await waitForCount(browser, initial);
    }
    const after = await listState(page);
    assert(after.top === before.top && after.filters.join() === before.filters.join(),
      'A contact decision should leave the filtered Event list untouched', { before, after });
    await page.recordStep('remote-' + action);
  }
}
