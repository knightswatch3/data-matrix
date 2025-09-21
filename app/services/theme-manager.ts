import Service from '@ember/service';

export default class ThemeManagerService extends Service {
  private currentTheme: 'light' | 'dark' = 'light';

  constructor() {
    super(...arguments);
    this.initializeTheme();
  }

  private initializeTheme(): void {
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      this.currentTheme = savedTheme;
    }
    this.applyTheme();
  }

  getCurrentTheme(): 'light' | 'dark' {
    return this.currentTheme;
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme();
    localStorage.setItem('theme', this.currentTheme);
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.currentTheme = theme;
    this.applyTheme();
    localStorage.setItem('theme', this.currentTheme);
  }

  private applyTheme(): void {
    const documentElement = document.documentElement;
    const body = document.body;
    
    // Remove existing theme classes
    documentElement.classList.remove('theme-dark', 'theme-light');
    body.classList.remove('theme-light', 'theme-dark');
    
    // Apply theme classes to both document and body
    if (this.currentTheme === 'dark') {
      documentElement.classList.add('theme-dark');
      body.classList.add('theme-dark');
    } else {
      documentElement.classList.add('theme-light');
      body.classList.add('theme-light');
    }
    
  }
}

// Don't remove this declaration: this is what enables TypeScript to resolve
// this service using `Owner.lookup('service:theme-manager')`, as well
// as to check when you pass the service name as an argument to the decorator,
// like `@service('theme-manager') declare altName: ThemeManagerService;`.
declare module '@ember/service' {
  interface Registry {
    'theme-manager': ThemeManagerService;
  }
}
