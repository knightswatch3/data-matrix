import Controller from '@ember/controller';
import { service } from '@ember/service';

export default class DataGridController extends Controller {
  @service('theme-manager') themeManager;

  get isLightTheme() {
    return this.themeManager.getCurrentTheme() === 'light';
  }

  get columnDefs() {
    return [
      { field: 'id', headerName: 'ID', width: 80, pinned: 'left' },
      { field: 'name', headerName: 'Name', width: 200, sortable: true, filter: true },
      { field: 'status', headerName: 'Status', width: 120 },
      { field: 'value', headerName: 'Value', width: 120, sortable: true, filter: 'agNumberColumnFilter' },
      { field: 'date', headerName: 'Date', width: 150, sortable: true, filter: 'agDateColumnFilter' },
      { field: 'category', headerName: 'Category', width: 150, sortable: true, filter: true },
      { field: 'description', headerName: 'Description', width: 300, sortable: true, filter: true }
    ];
  }

  get rowData() {
    return [
      { id: 1, name: 'Matrix Node Alpha', status: 'active', value: 100, date: '2024-01-15', category: 'Core', description: 'Primary matrix processing node' },
      { id: 2, name: 'Matrix Node Beta', status: 'inactive', value: 75, date: '2024-01-14', category: 'Core', description: 'Secondary matrix processing node' },
      { id: 3, name: 'Data Stream Gamma', status: 'active', value: 200, date: '2024-01-16', category: 'Data', description: 'High-speed data processing stream' },
      { id: 4, name: 'Security Module Delta', status: 'warning', value: 50, date: '2024-01-13', category: 'Security', description: 'Security monitoring and protection' },
      { id: 5, name: 'Backup System Epsilon', status: 'active', value: 150, date: '2024-01-12', category: 'Backup', description: 'Automated backup and recovery system' },
      { id: 6, name: 'Analytics Engine Zeta', status: 'active', value: 300, date: '2024-01-17', category: 'Analytics', description: 'Real-time data analytics processing' },
      { id: 7, name: 'Communication Hub Theta', status: 'inactive', value: 25, date: '2024-01-11', category: 'Communication', description: 'Inter-node communication management' },
      { id: 8, name: 'Storage Array Iota', status: 'active', value: 400, date: '2024-01-18', category: 'Storage', description: 'Distributed storage management system' },
      { id: 9, name: 'Monitoring Station Kappa', status: 'warning', value: 80, date: '2024-01-10', category: 'Monitoring', description: 'System health and performance monitoring' },
      { id: 10, name: 'Update Service Lambda', status: 'active', value: 120, date: '2024-01-19', category: 'Maintenance', description: 'Automated system updates and patches' }
    ];
  }

  get gridOptions() {
    return {
      onSelectionChanged: this.onSelectionChanged
    };
  }

  onSelectionChanged = () => {
    console.log('Selection changed');
  };
}