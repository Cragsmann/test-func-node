const assert = require('assert');
const { handle } = require('../index');

async function test() {
  const context = { log: { info: () => {} } };
  const result = await handle(context);
  assert.strictEqual(result.statusCode, 200);
  console.log('Test passed');
}

test();
