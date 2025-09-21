import { module, test } from 'qunit';
import { setupRenderingTest } from 'ag-grid-app/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | demo-dashboard', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<DemoDashboard />`);

    assert.dom().hasText('');

    // Template block usage:
    await render(hbs`
      <DemoDashboard>
        template block text
      </DemoDashboard>
    `);

    assert.dom().hasText('template block text');
  });
});
