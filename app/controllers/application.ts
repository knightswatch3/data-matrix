import Controller from '@ember/controller';
import { service } from '@ember/service';

export default class ApplicationController extends Controller {
  @service('theme-manager') themeManager;

  get isLightTheme() {
    return this.themeManager.getCurrentTheme() === 'light';
  }

  toggleTheme = () => this.themeManager.toggleTheme();
}
