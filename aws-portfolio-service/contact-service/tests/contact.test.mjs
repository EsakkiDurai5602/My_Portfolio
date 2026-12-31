import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler, resetInMemoryState } from '../handler.mjs';

process.env.SENDER_EMAIL = 'esakkidurai5600@gmail.com';
process.env.RECIPIENT_EMAIL = 'esakkidurai5600@gmail.com';
process.env.ALLOWED_ORIGINS = 'https://esakkidurai5602.github.io,http://localhost:5173';
process.env.RATE_LIMIT_MAX_REQUESTS = '5';
process.env.RATE_LIMIT_WINDOW_MS = '600000';

function makeEvent(body, overrides = {}) {
  return {
    requestContext: {
      requestId: 'test-req-1',
      http: { method: 'POST', sourceIp: '203.0.113.10' },
    },
    headers: {
      'content-type': 'application/json',
      origin: 'https://esakkidurai5602.github.io',
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...overrides,
  };
}

describe('contact-handler', () => {
  beforeEach(() => {
    resetInMemoryState();
  });

  it('accepts valid submission and sends SES email with Reply-To', async () => {
    let capturedCmd = null;
    const handler = createHandler({
      sesClient: {
        async send(cmd) {
          capturedCmd = cmd;
          return { MessageId: 'ses-msg-123' };
        },
      },
      nowFn: () => 1700000000000,
    });

    const res = await handler(
      makeEvent({
        name: 'Asha Recruiter',
        email: 'asha+hiring@company.dev',
        subject: 'Java Backend Role',
        message: 'We would love to interview you for a backend engineer role.',
        website: '',
        elapsedMs: 4200,
      })
    );

    assert.equal(res.statusCode, 200);
    const json = JSON.parse(res.body);
    assert.equal(json.success, true);
    assert.equal(json.messageId, 'ses-msg-123');
    assert.equal(res.headers['Access-Control-Allow-Origin'], 'https://esakkidurai5602.github.io');
    assert.equal(capturedCmd.input.FromEmailAddress, 'esakkidurai5600@gmail.com');
    assert.deepEqual(capturedCmd.input.Destination.ToAddresses, ['esakkidurai5600@gmail.com']);
    assert.deepEqual(capturedCmd.input.ReplyToAddresses, ['asha+hiring@company.dev']);
  });

  it('rejects empty fields with 400 and field errors', async () => {
    const handler = createHandler({ sesClient: { send: async () => ({}) } });
    const res = await handler(makeEvent({ name: '', email: '', subject: '', message: '' }));
    assert.equal(res.statusCode, 400);
    const json = JSON.parse(res.body);
    assert.equal(json.success, false);
    assert.ok(json.errors.name && json.errors.email && json.errors.subject && json.errors.message);
  });

  it('rejects invalid email with 400', async () => {
    const handler = createHandler({ sesClient: { send: async () => ({}) } });
    const res = await handler(
      makeEvent({
        name: 'Test User',
        email: 'not-an-email',
        subject: 'Hello',
        message: 'Valid length message body.',
      })
    );
    assert.equal(res.statusCode, 400);
    assert.ok(JSON.parse(res.body).errors.email);
  });

  it('rejects malformed JSON with 400', async () => {
    const handler = createHandler({ sesClient: { send: async () => ({}) } });
    const res = await handler(makeEvent('{bad json'));
    assert.equal(res.statusCode, 400);
  });

  it('rejects unsupported content-type with 415', async () => {
    const handler = createHandler({ sesClient: { send: async () => ({}) } });
    const res = await handler(
      makeEvent('name=a', {
        headers: { 'content-type': 'text/plain', origin: 'https://esakkidurai5602.github.io' },
      })
    );
    assert.equal(res.statusCode, 415);
  });

  it('rejects oversized body with 413', async () => {
    const handler = createHandler({ sesClient: { send: async () => ({}) } });
    const res = await handler(
      makeEvent({
        name: 'Test',
        email: 'a@b.com',
        subject: 'Big',
        message: 'x'.repeat(18000),
      })
    );
    assert.equal(res.statusCode, 413);
  });

  it('silently drops honeypot spam without invoking SES', async () => {
    let called = false;
    const handler = createHandler({
      sesClient: {
        async send() {
          called = true;
          return {};
        },
      },
    });
    const res = await handler(
      makeEvent({
        name: 'Spam Bot',
        email: 'bot@spam.example',
        subject: 'Buy now',
        message: 'Spam payload with website filled.',
        website: 'https://spam.example',
      })
    );
    assert.equal(res.statusCode, 200);
    assert.equal(called, false);
  });

  it('blocks duplicate submission within window', async () => {
    let calls = 0;
    const handler = createHandler({
      sesClient: {
        async send() {
          calls += 1;
          return { MessageId: `m-${calls}` };
        },
      },
      nowFn: () => 1700000000000,
    });
    const payload = {
      name: 'User One',
      email: 'user@example.com',
      subject: 'Question',
      message: 'This is a valid duplicate test message.',
    };
    const r1 = await handler(makeEvent(payload));
    const r2 = await handler(makeEvent(payload));
    assert.equal(r1.statusCode, 200);
    assert.equal(r2.statusCode, 429);
    assert.equal(calls, 1);
  });

  it('enforces per-IP rate limiting', async () => {
    const handler = createHandler({
      sesClient: { async send() { return { MessageId: 'ok' }; } },
      nowFn: () => 1700000000000,
    });
    for (let i = 0; i < 5; i += 1) {
      const r = await handler(
        makeEvent({
          name: 'Rate Test',
          email: `user${i}@example.com`,
          subject: `Subject ${i}`,
          message: `Unique message payload number ${i}.`,
        })
      );
      assert.equal(r.statusCode, 200);
    }
    const blocked = await handler(
      makeEvent({
        name: 'Rate Test',
        email: 'user99@example.com',
        subject: 'Subject 99',
        message: 'One more message exceeding quota.',
      })
    );
    assert.equal(blocked.statusCode, 429);
    assert.ok(blocked.headers['Retry-After']);
  });

  it('returns 502 cleanly when SES rejects email (e.g. sandbox restriction)', async () => {
    const err = new Error('Email address is not verified.');
    err.name = 'MessageRejected';
    const handler = createHandler({
      sesClient: { async send() { throw err; } },
    });
    const res = await handler(
      makeEvent({
        name: 'Valid User',
        email: 'user@example.com',
        subject: 'Hello',
        message: 'Testing SES sandbox rejection handling.',
      })
    );
    assert.equal(res.statusCode, 502);
    assert.equal(JSON.parse(res.body).success, false);
  });
});
