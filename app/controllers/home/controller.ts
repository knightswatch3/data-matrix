import Controller from '@ember/controller';
import { service } from '@ember/service';

export default class HomeController extends Controller {
  @service('theme-manager') themeManager;

  toggleTheme = () => this.themeManager.toggleTheme();
  
  get isLightTheme() {
    return this.themeManager.getCurrentTheme() === 'light';
  }
  get metrics() {
    return [
      {
        icon: '📊',
        label: 'Total Data Points',
        value: '1,234',
        change: '+12.5%',
        changeColor: 'text-positive',
        bgColor: 'bg-surface-md'
      },
      {
        icon: '✅',
        label: 'Active Systems',
        value: '567',
        change: '+8.2%',
        changeColor: 'text-positive',
        bgColor: 'bg-surface-md'
      },
      {
        icon: '⚠️',
        label: 'Alerts',
        value: '23',
        change: '-5.1%',
        changeColor: 'text-critical',
        bgColor: 'bg-surface-md'
      },
      {
        icon: '⚡',
        label: 'Matrix Status',
        value: '∞',
        change: 'Stable',
        changeColor: 'text-informational',
        bgColor: 'bg-surface-md'
      }
    ];
  }

  get quickActions() {
    return [
      {
        icon: '📋',
        title: 'Data Grid',
        description: 'Explore and manage your data',
        route: 'data-grid',
        bgColor: 'bg-surface-md'
      },
      {
        icon: '📊',
        title: 'Analytics',
        description: 'View data insights and reports',
        route: 'data-grid',
        bgColor: 'bg-surface-md'
      }
    ];
  }
}