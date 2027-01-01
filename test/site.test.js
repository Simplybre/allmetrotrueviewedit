// Runs the real site code in Cloudflare's local runtime with a FAKE email service.
// Every outgoing request is caught by fakeEmailService, so no real email can be sent.
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createTestHarness } from 'wrangler';

const configPath = new URL('../wrangler.jsonc', import.meta.url);
const FAKE_KEY = 'fake-key-for-tests';

let sent = [];
let emailStatus = 200;

// The local runtime sends the site's outgoing requests through this function.
globalThis.fetch = async function fakeEmailService(input, init) {
  const request = new Request(input, init);
  sent.push({
    url: request.url,
    auth: request.headers.get('authorization'),
    body: await request.json(),
  });
  return new Response(JSON.stringify({ id: 'fake' }), { status: emailStatus });
};

const withKey = createTestHarness({
  workers: [{ configPath, secrets: { RESEND_API_KEY: FAKE_KEY } }],
});
const withoutKey = createTestHarness({
  workers: [{ configPath, secrets: { RESEND_API_KEY: '' } }],
});

before(async () => {
  await withKey.listen();
  await withoutKey.listen();
});
after(async () => {
  await withKey.close();
  await withoutKey.close();
});
beforeEach(() => {
  sent = [];
  emailStatus = 200;
});

const goodLead = {
  name: 'Test <b>Person</b>',
  phone: '(763) 555-0100',
  email: 'test@example.com',
  address: 'Isanti',
  services: ['Window cleaning'],
  notes: 'Just a test',
  company: '',
};

async function quote(site, body) {
  const res = await site.fetch('/api/quote', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
}

test('home and privacy pages load', async () => {
  const home = await withKey.fetch('/');
  assert.equal(home.status, 200);
  assert.match(await home.text(), /All Metro TrueView/);
  const privacy = await withKey.fetch('/privacy');
  assert.equal(privacy.status, 200);
  assert.match(await privacy.text(), /<h1>Privacy Policy<\/h1>/);
});

test('a good quote request sends one email with the lead in it', async () => {
  const { status, data } = await quote(withKey, goodLead);
  assert.equal(status, 200);
  assert.deepEqual(data, { ok: true, delivered: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, 'https://api.resend.com/emails');
  assert.equal(sent[0].auth, `Bearer ${FAKE_KEY}`);
  assert.deepEqual(sent[0].body.to, ['allmetrotrueview@outlook.com']);
  assert.equal(sent[0].body.reply_to, 'test@example.com');
  assert.match(sent[0].body.html, /Window cleaning/);
  assert.match(sent[0].body.html, /Test &lt;b&gt;Person&lt;\/b&gt;/);
});

test('without RESEND_API_KEY the visitor sees success but no email goes out', async () => {
  const { status, data } = await quote(withoutKey, goodLead);
  assert.equal(status, 200);
  assert.deepEqual(data, { ok: true, delivered: false });
  assert.equal(sent.length, 0);
});

test('if the email service fails, the reply says it was not delivered', async () => {
  emailStatus = 500;
  const { data } = await quote(withKey, goodLead);
  assert.deepEqual(data, { ok: true, delivered: false });
  assert.equal(sent.length, 1);
});

test('spam bots that fill the hidden field are ignored', async () => {
  const { status } = await quote(withKey, { ...goodLead, company: 'Bot Inc' });
  assert.equal(status, 200);
  assert.equal(sent.length, 0);
});

test('bad requests are refused and send nothing', async () => {
  assert.equal((await quote(withKey, { ...goodLead, phone: '123' })).status, 400);
  assert.equal((await quote(withKey, { ...goodLead, services: [] })).status, 400);
  assert.equal((await quote(withKey, { ...goodLead, email: 'nope' })).status, 400);
  assert.equal((await quote(withKey, 'not json')).status, 400);
  const get = await withKey.fetch('/api/quote');
  assert.equal(get.status, 405);
  assert.equal(sent.length, 0);
});
