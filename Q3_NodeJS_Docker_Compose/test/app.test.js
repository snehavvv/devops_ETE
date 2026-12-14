const assert = require('assert');
const app = require('../app');

const server = app.listen(0, async () => {
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.strictEqual(res.status, 200, 'Health endpoint should return 200');
    const body = await res.json();
    assert.strictEqual(body.status, 'ok');
    console.log('Q3 Node.js app test passed!');
    server.close(() => process.exit(0));
  } catch (err) {
    console.error('Q3 test failed:', err);
    server.close(() => process.exit(1));
  }
});
