import { Component, computed, inject } from '@angular/core';
import { userStore } from '../../store/user.store';
import { AgGridAngular } from 'ag-grid-angular';

import { GridApi, GridReadyEvent, type ColDef } from 'ag-grid-community';
import { ActionCellRenderer } from '../action-cell-renderer/action-cell-renderer.component';
import { RouterLink } from '@angular/router';

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-users-list',
  imports: [AgGridAngular, RouterLink],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList {
  
  readonly userStore = inject(userStore);
  readonly rowsData = computed(() => this.userStore.entities());
  readonly totalUsersCount = computed(() => this.userStore.entities().length);
  private gridApi!: GridApi;

  colDefs: ColDef[] = [
        { field: "firstName", flex: 1, filter: true },
        { field: "lastName", flex: 1 },
        { field: "email", flex: 1 },
        { field: "gender", flex: 1, valueFormatter: (params) => params.value === 'M' ? 'Male' : 'Female' },
        { field: "actions", flex: 1 , cellRenderer: ActionCellRenderer }
  ];

    onGridReady(params: GridReadyEvent) {
      this.gridApi =  params.api;

    }

    onFilterTextBoxChanged(){
       this.gridApi.setGridOption(
      "quickFilterText",
      (document.getElementById("filter-text-box") as HTMLInputElement).value.toLowerCase(),
    );
    }

}
