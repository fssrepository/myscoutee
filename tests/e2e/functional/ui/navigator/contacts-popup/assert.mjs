import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import {
  assertNoDocumentHorizontalOverflow,
  waitForSmartListSettled,
  waitForVisibleText
} from '@fssrepository/myscoutee-e2e/functional/ui/lib/ui-contracts.mjs';

export async function assertUi({ page }) {
  await page.clickVisible('app-home-header [data-guide-item="home-chat"]');
  await page.clickVisible('button[data-guide-control="contacts"]');
  await page.waitForSelector('.contacts-popup-content');
  await page.waitForNetwork('/api/navigator/contacts', { timeoutMs: 30000 });
  await waitForSmartListSettled(page, '.contacts-popup-content');
  await waitForVisibleText(page, '.contacts-popup-content', 'Kiss Balázs', 30000);
  await waitForVisibleText(page, '.contacts-popup-content', 'balazs.kiss@example.com', 30000);
  await waitForVisibleText(page, '.contacts-popup-content', '+1 312 555 0184', 30000);

  const cardCount = await page.visibleCount('.contact-card');
  assert(cardCount >= 1, 'Contacts popup should render at least one saved contact card', { cardCount });
  await assertNoDocumentHorizontalOverflow(page);
}
