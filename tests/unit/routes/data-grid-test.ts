import { module, test } from 'qunit';
import { setupTest } from 'ag-grid-app/tests/helpers';

module('Unit | Route | data-grid', function (hooks) {
  setupTest(hooks);

  test('it exists', function (assert) {
    const route = this.owner.lookup('route:data-grid');
    assert.ok(route);
  });
});
