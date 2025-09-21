import { module, test } from 'qunit';
import { setupTest } from 'ag-grid-app/tests/helpers';

module('Unit | Controller | data-grid', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const controller = this.owner.lookup('controller:data-grid');
    assert.ok(controller);
  });
});
