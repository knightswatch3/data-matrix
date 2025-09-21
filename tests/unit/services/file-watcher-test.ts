import { module, test } from 'qunit';
import { setupTest } from 'ag-grid-app/tests/helpers';

module('Unit | Service | file-watcher', function (hooks) {
  setupTest(hooks);

  // TODO: Replace this with your real tests.
  test('it exists', function (assert) {
    const service = this.owner.lookup('service:file-watcher');
    assert.ok(service);
  });
});
