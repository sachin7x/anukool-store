import test from 'node:test';
import assert from 'node:assert/strict';

const API_BASE = 'http://127.0.0.1:4000';

test('Auth: GET /api/auth/me returns null without session', async () => {
  const res = await fetch(`${API_BASE}/api/auth/me`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.admin, null);
});

test('Auth: GET /api/csrf returns token', async () => {
  const res = await fetch(`${API_BASE}/api/csrf`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.csrfToken && data.csrfToken.length === 64);
});

test('Auth: POST /api/auth/login requires CSRF', async () => {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@anukool.in', password: 'admin12345678901' }),
  });
  assert.equal(res.status, 403);
});
