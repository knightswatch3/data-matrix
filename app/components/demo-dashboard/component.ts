import Component from '@glimmer/component';

export interface DemoDashboardSignature {
  // The arguments accepted by the component
  Args: {};
  // Any blocks yielded by the component
  Blocks: {
    default: []
  };
  // The element to which `...attributes` is applied in the component template
  Element: null;
}

export default class DemoDashboard extends Component<DemoDashboardSignature> {
  get cards() {
    return [
      { title: 'Active Users', value: '2,468', color: 'bg-surface-base' },
      { title: 'Active Sessions', value: '567', color: 'bg-surface-elevated' },
      { title: 'Revenue', value: '$12,345', color: 'bg-surface-base' },
      { title: 'Growth Rate', value: '+12.5%', color: 'bg-surface-elevated' }
    ];
  }
}
