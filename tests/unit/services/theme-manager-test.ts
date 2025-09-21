import { module, test } from 'qunit';
import { setupTest } from 'ag-grid-app/tests/helpers';

module('Unit | Service | theme-manager', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const service = this.owner.lookup('service:theme-manager');
    assert.ok(service);
  });
});
