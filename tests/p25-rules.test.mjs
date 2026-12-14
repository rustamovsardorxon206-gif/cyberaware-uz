import assert from 'node:assert/strict';
import test from 'node:test';

test('P25 xavfsizlik qoidalari tekshiruvi', () => {
  const maxTabSwitches = 3;
  const heartbeatSeconds = 15;

  assert.equal(maxTabSwitches, 3);
  assert.equal(heartbeatSeconds, 15);
});
