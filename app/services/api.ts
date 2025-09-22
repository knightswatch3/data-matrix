import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';

// MSA-compliant response interface
export interface ApiResponse<T> {
  meta: {
    timestamp: string;
    version: string;
    requestId: string;
    status: 'success' | 'error';
    message?: string;
  };
  resources: T[];
  pagination: {
    limit: number;
    pageSize: number;
    page: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// Sample data interface
export interface MatrixDataItem {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'warning' | 'critical';
  value: number;
  date: string;
  category: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  lastUpdated: string;
  tags: string[];
  // Additional complex fields for 12 columns
  region: string;
  version: string;
  cpuUsage: number;
  memoryUsage: number;
  networkLatency: number;
  uptime: number;
  lastBackup: string;
  assignedTo: string;
  department: string;
  cost: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  complianceStatus: 'compliant' | 'non-compliant' | 'pending' | 'exempt';
}

export default class ApiService extends Service {
  @tracked isLoading = false;
  @tracked lastRequestId = '';

  // Configuration - easily changeable total items count
  private readonly TOTAL_ITEMS = 500;

  // Simulate API delay
  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Generate unique request ID
  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Generate sample data
  private generateSampleData(page: number, pageSize: number): MatrixDataItem[] {
    const totalItems = this.TOTAL_ITEMS;
    const startIndex = (page - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    
    const categories = ['Core', 'Data', 'Security', 'Backup', 'Analytics', 'Communication', 'Storage', 'Monitoring', 'Maintenance'];
    const statuses: MatrixDataItem['status'][] = ['active', 'inactive', 'warning', 'critical'];
    const priorities: MatrixDataItem['priority'][] = ['low', 'medium', 'high', 'critical'];
    const tags = ['matrix', 'node', 'system', 'data', 'security', 'backup', 'analytics', 'monitoring'];
    const regions = ['US-East', 'US-West', 'EU-Central', 'Asia-Pacific', 'Canada-Central', 'Australia-Southeast'];
    const versions = ['v2.1.4', 'v2.2.1', 'v2.3.0', 'v2.1.8', 'v2.2.5', 'v2.3.2', 'v2.4.0', 'v2.1.12'];
    const assignedTo = ['John Smith', 'Sarah Johnson', 'Mike Chen', 'Emily Davis', 'Alex Rodriguez', 'Lisa Wang', 'David Brown', 'Maria Garcia'];
    const departments = ['Engineering', 'Operations', 'Security', 'Data Science', 'Infrastructure', 'DevOps', 'QA', 'Support'];
    const riskLevels: MatrixDataItem['riskLevel'][] = ['low', 'medium', 'high', 'critical'];
    const complianceStatuses: MatrixDataItem['complianceStatus'][] = ['compliant', 'non-compliant', 'pending', 'exempt'];

    const data: MatrixDataItem[] = [];
    
    for (let i = startIndex; i < endIndex; i++) {
      const id = `MATRIX-${String(i + 1).padStart(4, '0')}`;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const priority = priorities[Math.floor(Math.random() * priorities.length)];
      const category = categories[Math.floor(Math.random() * categories.length)];
      const region = regions[Math.floor(Math.random() * regions.length)];
      const version = versions[Math.floor(Math.random() * versions.length)];
      const assignedToPerson = assignedTo[Math.floor(Math.random() * assignedTo.length)];
      const department = departments[Math.floor(Math.random() * departments.length)];
      const riskLevel = riskLevels[Math.floor(Math.random() * riskLevels.length)];
      const complianceStatus = complianceStatuses[Math.floor(Math.random() * complianceStatuses.length)];
      
      // Generate realistic metrics
      const cpuUsage = Math.round((Math.random() * 100) * 100) / 100; // 0-100%
      const memoryUsage = Math.round((Math.random() * 100) * 100) / 100; // 0-100%
      const networkLatency = Math.round((Math.random() * 200 + 10) * 100) / 100; // 10-210ms
      const uptime = Math.round((Math.random() * 365 + 1) * 100) / 100; // 1-365 days
      const cost = Math.round((Math.random() * 5000 + 100) * 100) / 100; // $100-$5100
      
      // Generate dates
      const now = new Date();
      const lastUpdated = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000);
      const lastBackup = new Date(now.getTime() - Math.random() * 3 * 24 * 60 * 60 * 1000);
      const createdDate = new Date(now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      
      data.push({
        id,
        name: `Matrix Node ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
        status,
        value: Math.floor(Math.random() * 500) + 50,
        date: createdDate.toISOString().split('T')[0],
        category,
        description: `Advanced matrix processing node ${i + 1} with enhanced capabilities and ${category.toLowerCase()} integration`,
        priority,
        lastUpdated: lastUpdated.toISOString(),
        tags: tags.slice(0, Math.floor(Math.random() * 3) + 1),
        region,
        version,
        cpuUsage,
        memoryUsage,
        networkLatency,
        uptime,
        lastBackup: lastBackup.toISOString().split('T')[0],
        assignedTo: assignedToPerson,
        department,
        cost,
        riskLevel,
        complianceStatus
      });
    }
    
    return data;
  }

  // Get matrix data with pagination
  async getMatrixData(page: number = 1, pageSize: number = 10): Promise<ApiResponse<MatrixDataItem>> {
    this.isLoading = true;
    const requestId = this.generateRequestId();
    this.lastRequestId = requestId;

    try {
      // Simulate network delay (500-1500ms)
      const delayMs = Math.floor(Math.random() * 1000) + 500;
      await this.delay(delayMs);

      // Check if request was cancelled (for demo purposes, we'll ignore this)
      if (this.lastRequestId !== requestId) {
        throw new Error('Request cancelled');
      }

      const totalItems = this.TOTAL_ITEMS;
      const totalPages = Math.ceil(totalItems / pageSize);
      const data = this.generateSampleData(page, pageSize);

      const response: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'success',
          message: 'Data retrieved successfully'
        },
        resources: data,
        pagination: {
          limit: pageSize,
          pageSize,
          page,
          total: totalItems,
          totalPages,
          hasNext: page < totalPages,
          hasPrevious: page > 1
        }
      };

      this.isLoading = false;
      return response;

    } catch (error) {
      this.isLoading = false;
      
      const errorResponse: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'error',
          message: error instanceof Error ? error.message : 'Unknown error occurred'
        },
        resources: [],
        pagination: {
          limit: pageSize,
          pageSize,
          page,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false
        }
      };

      return errorResponse;
    }
  }

  // Get single matrix item by ID
  async getMatrixItem(id: string): Promise<ApiResponse<MatrixDataItem>> {
    this.isLoading = true;
    const requestId = this.generateRequestId();
    this.lastRequestId = requestId;

    try {
      // Simulate network delay
      await this.delay(300);

      // Generate sample data and find the item
      const allData = this.generateSampleData(1, 150);
      const item = allData.find(d => d.id === id);

      if (!item) {
        throw new Error(`Matrix item with ID ${id} not found`);
      }

      const response: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'success',
          message: 'Item retrieved successfully'
        },
        resources: [item],
        pagination: {
          limit: 1,
          pageSize: 1,
          page: 1,
          total: 1,
          totalPages: 1,
          hasNext: false,
          hasPrevious: false
        }
      };

      this.isLoading = false;
      return response;

    } catch (error) {
      this.isLoading = false;
      
      const errorResponse: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'error',
          message: error instanceof Error ? error.message : 'Unknown error occurred'
        },
        resources: [],
        pagination: {
          limit: 1,
          pageSize: 1,
          page: 1,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false
        }
      };

      return errorResponse;
    }
  }

  // Search matrix data
  async searchMatrixData(query: string, page: number = 1, pageSize: number = 10): Promise<ApiResponse<MatrixDataItem>> {
    this.isLoading = true;
    const requestId = this.generateRequestId();
    this.lastRequestId = requestId;

    try {
      // Simulate network delay
      await this.delay(800);

      // Generate all data and filter by query
      const allData = this.generateSampleData(1, this.TOTAL_ITEMS);
      const filteredData = allData.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );

      const totalItems = filteredData.length;
      const totalPages = Math.ceil(totalItems / pageSize);
      const startIndex = (page - 1) * pageSize;
      const endIndex = Math.min(startIndex + pageSize, totalItems);
      const paginatedData = filteredData.slice(startIndex, endIndex);

      const response: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'success',
          message: `Found ${totalItems} items matching "${query}"`
        },
        resources: paginatedData,
        pagination: {
          limit: pageSize,
          pageSize,
          page,
          total: totalItems,
          totalPages,
          hasNext: page < totalPages,
          hasPrevious: page > 1
        }
      };

      this.isLoading = false;
      return response;

    } catch (error) {
      this.isLoading = false;
      
      const errorResponse: ApiResponse<MatrixDataItem> = {
        meta: {
          timestamp: new Date().toISOString(),
          version: '1.0.0',
          requestId,
          status: 'error',
          message: error instanceof Error ? error.message : 'Search failed'
        },
        resources: [],
        pagination: {
          limit: pageSize,
          pageSize,
          page,
          total: 0,
          totalPages: 0,
          hasNext: false,
          hasPrevious: false
        }
      };

      return errorResponse;
    }
  }

  // Cancel current request
  cancelCurrentRequest(): void {
    this.lastRequestId = '';
    this.isLoading = false;
  }
}

// Don't remove this declaration: this is what enables TypeScript to resolve
// this service using `Owner.lookup('service:api')`, as well
// as to check when you pass the service name as an argument to the decorator,
// like `@service('api') declare altName: ApiService;`.
declare module '@ember/service' {
  interface Registry {
    'api': ApiService;
  }
}

