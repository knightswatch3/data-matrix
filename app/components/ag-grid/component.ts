import Component from '@glimmer/component';
import { action } from '@ember/object';
import { createGrid, GridApi, ColumnApi, GridOptions } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface AgGridSignature {
  Args: {
    columnDefs: any[];
    rowData: any[];
    gridOptions?: GridOptions;
  };
  Element: HTMLDivElement;
}

export default class AgGridComponent extends Component<AgGridSignature> {
  private gridApi: GridApi | null = null;
  private columnApi: ColumnApi | null = null;

  get defaultGridOptions(): GridOptions {
    return {
      defaultColDef: {
        resizable: true,
        sortable: true,
        filter: true
      },
      pagination: true,
      paginationPageSize: 10,
      onGridReady: this.onGridReady,
      ...this.args.gridOptions
    };
  }

  @action
  didInsert(element: HTMLDivElement) {
    const gridOptions: GridOptions = {
      ...this.defaultGridOptions,
      columnDefs: this.args.columnDefs,
      rowData: this.args.rowData
    };

    // Create the grid
    this.gridApi = createGrid(element, gridOptions);
  }

  @action
  willDestroy() {
    if (this.gridApi) {
      this.gridApi.destroy();
      this.gridApi = null;
      this.columnApi = null;
    }
  }

  private onGridReady = (params: any) => {
    this.gridApi = params.api;
    this.columnApi = params.columnApi;
  };
}
