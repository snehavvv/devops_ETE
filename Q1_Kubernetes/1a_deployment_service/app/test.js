const http = require('http');
const assert = require('assert');
const app = require('./server');

const server = app.listen(0, async () => {
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/healthz`);
    assert.strictEqual(healthRes.status, 200, 'Health endpoint should return 200');
    const healthJson = await healthRes.json();
    assert.strictEqual(healthJson.status, 'ok');

    const voteRes = await fetch(`${baseUrl}/api/vote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pet: 'cats' }),
    });
    assert.strictEqual(voteRes.status, 200, 'Vote endpoint should return 200');
    const voteJson = await voteRes.json();
    assert.strictEqual(voteJson.votes.cats, 1, 'Cats vote count should be 1');

    const metricsRes = await fetch(`${baseUrl}/metrics`);
    assert.strictEqual(metricsRes.status, 200, 'Metrics endpoint should return 200');

    console.log('All Cats vs Dogs tests passed!');
    server.close(() => process.exit(0));
  } catch (err) {
    console.error('Test failed:', err);
    server.close(() => process.exit(1));
  }
});
