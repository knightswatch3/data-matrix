import Controller from '@ember/controller';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import type { ApiResponse, MatrixDataItem } from '../services/api';

export default class DataGridController extends Controller {
  @service('theme-manager') themeManager;
  @service('api') api;
  
  @tracked currentPage = 1;
  @tracked pageSize = 10;
  @tracked rowData: MatrixDataItem[] = [];
  @tracked paginationInfo: any = null;
  @tracked selectedRows: MatrixDataItem[] = [];

  constructor() {
    super(...arguments);
    console.log('DataGridController constructor called');
    console.log('API service available:', !!this.api);
    this.loadData();
  }

  get isLightTheme() {
    return this.themeManager.getCurrentTheme() === 'light';
  }

  get paginationRange() {
    if (!this.paginationInfo) return { start: 0, end: 0 };
    
    const start = (this.paginationInfo.page - 1) * this.paginationInfo.pageSize + 1;
    const end = Math.min(this.paginationInfo.page * this.paginationInfo.pageSize, this.paginationInfo.total);
    
    return { start, end };
  }

  get columnDefs() {
    return [
      { 
        field: 'id', 
        headerName: 'ID', 
        width: 120, 
        pinned: 'left',
        cellClass: 'font-mono text-sm',
        filter: 'agTextColumnFilter'
      },
      { 
        field: 'name', 
        headerName: 'Name', 
        width: 200, 
        sortable: true, 
        filter: 'agTextColumnFilter',
        cellClass: 'font-medium'
      },
      { 
        field: 'status', 
        headerName: 'Status', 
        width: 120,
        cellRenderer: this.statusRenderer,
        filter: 'agSetColumnFilter'
      },
      { 
        field: 'priority', 
        headerName: 'Priority', 
        width: 100,
        cellRenderer: this.priorityRenderer,
        filter: 'agSetColumnFilter'
      },
      { 
        field: 'region', 
        headerName: 'Region', 
        width: 140, 
        sortable: true, 
        filter: 'agSetColumnFilter',
        cellClass: 'text-sm'
      },
      { 
        field: 'version', 
        headerName: 'Version', 
        width: 100, 
        sortable: true, 
        filter: 'agSetColumnFilter',
        cellClass: 'font-mono text-sm'
      },
      { 
        field: 'cpuUsage', 
        headerName: 'CPU %', 
        width: 100, 
        sortable: true, 
        filter: 'agNumberColumnFilter',
        cellClass: 'text-right font-mono',
        cellRenderer: this.percentageRenderer
      },
      { 
        field: 'memoryUsage', 
        headerName: 'Memory %', 
        width: 110, 
        sortable: true, 
        filter: 'agNumberColumnFilter',
        cellClass: 'text-right font-mono',
        cellRenderer: this.percentageRenderer
      },
      { 
        field: 'networkLatency', 
        headerName: 'Latency (ms)', 
        width: 120, 
        sortable: true, 
        filter: 'agNumberColumnFilter',
        cellClass: 'text-right font-mono'
      },
      { 
        field: 'uptime', 
        headerName: 'Uptime (days)', 
        width: 130, 
        sortable: true, 
        filter: 'agNumberColumnFilter',
        cellClass: 'text-right font-mono'
      },
      { 
        field: 'cost', 
        headerName: 'Cost ($)', 
        width: 100, 
        sortable: true, 
        filter: 'agNumberColumnFilter',
        cellClass: 'text-right font-mono',
        cellRenderer: this.currencyRenderer
      },
      { 
        field: 'assignedTo', 
        headerName: 'Assigned To', 
        width: 140, 
        sortable: true, 
        filter: 'agTextColumnFilter',
        cellClass: 'text-sm'
      },
      { 
        field: 'department', 
        headerName: 'Department', 
        width: 120, 
        sortable: true, 
        filter: 'agSetColumnFilter',
        cellClass: 'text-sm'
      },
      { 
        field: 'riskLevel', 
        headerName: 'Risk Level', 
        width: 110,
        cellRenderer: this.riskLevelRenderer,
        filter: 'agSetColumnFilter'
      },
      { 
        field: 'complianceStatus', 
        headerName: 'Compliance', 
        width: 120,
        cellRenderer: this.complianceRenderer,
        filter: 'agSetColumnFilter'
      },
      { 
        field: 'lastBackup', 
        headerName: 'Last Backup', 
        width: 120, 
        sortable: true, 
        filter: 'agDateColumnFilter',
        cellClass: 'font-mono text-sm'
      },
      { 
        field: 'description', 
        headerName: 'Description', 
        width: 300, 
        sortable: true, 
        filter: 'agTextColumnFilter',
        cellClass: 'text-sm'
      }
    ];
  }

  get gridOptions() {
    return {
      onSelectionChanged: this.onSelectionChanged,
      onGridReady: this.onGridReady,
      rowSelection: 'multiple',
      suppressRowClickSelection: true,
      animateRows: true,
      pagination: false, // We'll handle pagination ourselves
      paginationPageSize: this.pageSize
    };
  }

  statusRenderer = (params: any) => {
    const status = params.value;
    const statusColors = {
      active: 'text-green-600 bg-green-100',
      inactive: 'text-gray-600 bg-gray-100',
      warning: 'text-yellow-600 bg-yellow-100',
      critical: 'text-red-600 bg-red-100'
    };
    
    const colorClass = statusColors[status as keyof typeof statusColors] || 'text-gray-600 bg-gray-100';
    
    return `<span class="px-2 py-1 rounded-full text-xs font-medium ${colorClass}">${status.toUpperCase()}</span>`;
  };

  priorityRenderer = (params: any) => {
    const priority = params.value;
    const priorityColors = {
      low: 'text-blue-600 bg-blue-100',
      medium: 'text-yellow-600 bg-yellow-100',
      high: 'text-orange-600 bg-orange-100',
      critical: 'text-red-600 bg-red-100'
    };
    
    const colorClass = priorityColors[priority as keyof typeof priorityColors] || 'text-gray-600 bg-gray-100';
    
    return `<span class="px-2 py-1 rounded-full text-xs font-medium ${colorClass}">${priority.toUpperCase()}</span>`;
  };

  percentageRenderer = (params: any) => {
    const value = params.value;
    const colorClass = value > 80 ? 'text-red-600' : value > 60 ? 'text-yellow-600' : 'text-green-600';
    return `<span class="${colorClass} font-mono">${value}%</span>`;
  };

  currencyRenderer = (params: any) => {
    const value = params.value;
    return `<span class="font-mono">$${value.toLocaleString()}</span>`;
  };

  riskLevelRenderer = (params: any) => {
    const riskLevel = params.value;
    const riskColors = {
      low: 'text-green-600 bg-green-100',
      medium: 'text-yellow-600 bg-yellow-100',
      high: 'text-orange-600 bg-orange-100',
      critical: 'text-red-600 bg-red-100'
    };
    
    const colorClass = riskColors[riskLevel as keyof typeof riskColors] || 'text-gray-600 bg-gray-100';
    
    return `<span class="px-2 py-1 rounded-full text-xs font-medium ${colorClass}">${riskLevel.toUpperCase()}</span>`;
  };

  complianceRenderer = (params: any) => {
    const compliance = params.value;
    const complianceColors = {
      compliant: 'text-green-600 bg-green-100',
      'non-compliant': 'text-red-600 bg-red-100',
      pending: 'text-yellow-600 bg-yellow-100',
      exempt: 'text-gray-600 bg-gray-100'
    };
    
    const colorClass = complianceColors[compliance as keyof typeof complianceColors] || 'text-gray-600 bg-gray-100';
    
    return `<span class="px-2 py-1 rounded-full text-xs font-medium ${colorClass}">${compliance.toUpperCase()}</span>`;
  };

  @action
  async loadData() {
    console.log('Loading data...', { page: this.currentPage, pageSize: this.pageSize });
    try {
      const response: ApiResponse<MatrixDataItem> = await this.api.getMatrixData(this.currentPage, this.pageSize);
      console.log('API Response:', response);
      
      if (response.meta.status === 'success') {
        this.rowData = response.resources;
        this.paginationInfo = response.pagination;
        console.log('Data loaded successfully:', this.rowData.length, 'items');
      } else {
        console.error('API Error:', response.meta.message);
        this.rowData = [];
        this.paginationInfo = null;
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      this.rowData = [];
      this.paginationInfo = null;
    }
  }

  @action
  async refreshData() {
    await this.loadData();
  }

  @action
  async changePageSize(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.pageSize = parseInt(target.value, 10);
    this.currentPage = 1; // Reset to first page when changing page size
    await this.loadData();
  }

  @action
  async previousPage() {
    if (this.paginationInfo?.hasPrevious) {
      this.currentPage = this.currentPage - 1;
      await this.loadData();
    }
  }

  @action
  async nextPage() {
    if (this.paginationInfo?.hasNext) {
      this.currentPage = this.currentPage + 1;
      await this.loadData();
    }
  }

  @action
  exportData() {
    // Simple CSV export
    const headers = ['ID', 'Name', 'Status', 'Priority', 'Value', 'Category', 'Date', 'Description'];
    const csvContent = [
      headers.join(','),
      ...this.rowData.map(row => [
        row.id,
        `"${row.name}"`,
        row.status,
        row.priority,
        row.value,
        `"${row.category}"`,
        row.date,
        `"${row.description}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `matrix-data-page-${this.currentPage}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  @action
  onSelectionChanged() {
    // This would be called when grid selection changes
    console.log('Selection changed');
  }

  @action
  onGridReady() {
    console.log('Grid ready');
  }
}