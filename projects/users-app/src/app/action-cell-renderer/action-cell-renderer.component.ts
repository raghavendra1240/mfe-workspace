import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ICellRendererParams } from "ag-grid-community";
import { userStore } from "../../store/user.store";

@Component({
    selector:'action-cell-renderer',
    template: `
     <a class="glyphicon glyphicon-edit btn btn-lg" [routerLink]="['user-form', params.data.id]"></a> | 
    <span class="glyphicon glyphicon-trash btn btn-lg" (click)="delete()"></span>
    `,
    imports:[RouterLink]
})

export class ActionCellRenderer  {
    readonly userStore = inject(userStore);
    params!: ICellRendererParams;
   
    agInit(params: ICellRendererParams): void {
        console.log('params', params);
        this.params = params;
    }

    delete() {
        const confirmation = confirm('Are you sure you want to delete this user?');
        if (confirmation) {
            console.log(this.params);
            this.userStore.removeUser(this.params.data.id);
        }
    }
}