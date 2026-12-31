import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localService } from './local-service.mjs';

const key = 'sk_test_myscoutee';
const headers = { Authorization: `Bearer ${key}` };
const posKey = '11111111-1111-4111-8111-111111111111';

test('Payment simulator retains receipts, revoked cards, configuration and card sequences across restart', async t => {
  const { http, restart, baseUrl } = await localService(t, {
    repository: 'myscoutee-payment-simulator', command: './cmd/payment-simulator',
    configure: ({ dir, address }) => ({
      PAYMENT_SIMULATOR_LISTEN_ADDR: address, PAYMENT_SIMULATOR_DATABASE_PATH: `${dir}/simulator.db`,
      PAYMENT_SIMULATOR_API_KEY: key, PAYMENT_SIMULATOR_BARION_POS_KEY: posKey
    }),
    healthy: data => data.service === 'myscoutee-payment-simulator'
  });
  const checkout = async (amount = '2500', expectedStatus = 200) => (await http.post('/v1/checkout/sessions', {
    headers: { ...headers, 'Idempotency-Key': 'checkout-001', 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      mode: 'payment', 'payment_intent_data[capture_method]': 'manual',
      success_url: `${baseUrl}/return?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${baseUrl}/cancel`,
      client_reference_id: 'checkout-internal-001', 'metadata[source_id]': 'event-001',
      'line_items[0][quantity]': '1', 'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][unit_amount]': amount, 'line_items[0][price_data][product_data][name]': 'Event'
    }).toString(), expectedStatus
  })).data;
  const first = await checkout();
  assert.ok(first.id);
  assert.equal(first.amount_total, 2500);
  assert.equal((await checkout()).id, first.id);
  await checkout('2600', 409);
  const barion = async () => (await http.post('/v2/Payment/Start', { json: {
    POSKey: posKey, PaymentType: 'DelayedCapture', GuestCheckout: true, FundingSources: ['BankCard'],
    PaymentRequestId: 'barion-001', RedirectUrl: `${baseUrl}/return`, CallbackUrl: `${baseUrl}/callback`,
    Currency: 'EUR', Locale: 'en-US', DelayedCapturePeriod: '7.00:00:00',
    Transactions: [{ POSTransactionId: 'transaction-001', Payee: 'merchant@example.test', Total: 12.5,
      Items: [{ Name: 'Event', Quantity: 1, Unit: 'piece', UnitPrice: 12.5, ItemTotal: 12.5 }] }]
  } })).data.PaymentId;
  const paymentId = await barion();
  assert.ok(paymentId);
  assert.equal(await barion(), paymentId);
  const methods = '/myscoutee/v1/payment-methods';
  const registrations = '/myscoutee/v1/payment-method-registrations';
  await http.delete(`${methods}/stripe/pm_sim_seed_alex_4242`, { headers, expectedStatus: 204 });
  async function configure(provider) {
    const access = await http.post('/myscoutee/v1/configuration-access', { headers, expectedStatus: 201 });
    const ticket = new URL(access.data.url);
    assert.equal(ticket.origin, baseUrl);
    const exchange = await fetch(ticket, { redirect: 'manual' });
    assert.equal(exchange.status, 303);
    const cookie = exchange.headers.get('set-cookie').split(';')[0];
    const response = await http.request('PUT', '/configuration-session', { headers: { Cookie: cookie },
      json: { provider, requiresHold: false, requires3ds: false } });
    assert.equal(response.data.provider, provider);
  }
  async function card(provider, id, name, code) {
    const registration = await http.post(registrations, { headers, expectedStatus: 201, json: {
      registration_id: id, user_reference: 'member', provider, expires_at: new Date(Date.now() + 300000).toISOString(),
      callback_url: `${baseUrl}/callback`
    } });
    const token = new URL(registration.data.url).searchParams.get('token');
    const { data } = await http.post(`/public/payment-method-registrations/${id}/generate-test-card`, {
      params: { token }, json: {}
    });
    assert.equal(data.cardholderName, name);
    assert.equal(data.securityCode, code);
  }
  await card('stripe', 'stripe-first', 'Stripe Test User 001', '237');
  await configure('none');
  await restart();
  assert.equal((await http.get('/myscoutee/v1/configuration', { headers })).data.provider, 'none');
  assert.equal((await http.get(`${registrations}/seed_pm_sim_seed_alex_4242`, { headers })).data.status, 'revoked');
  assert.equal((await http.get(`/v1/checkout/sessions/${first.id}`, { headers })).data.id, first.id);
  await http.get(`/v4/payment/${paymentId}/paymentstate`, { headers: { 'x-pos-key': posKey } });
  await configure('stripe');
  assert.equal((await checkout()).id, first.id);
  await card('stripe', 'stripe-second', 'Stripe Test User 002', '374');
  await configure('barion');
  await card('barion', 'barion-first', 'Barion Test User 001', '237');
});
