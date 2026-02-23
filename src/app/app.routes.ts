import { Routes } from '@angular/router';

import { TransactionComponent } from './components/transaction/transaction';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { ReportsComponent } from './pages/reports/reports';

export const routes: Routes = [

{
path:'',
component:DashboardComponent
},

{
path:'transactions',
component:TransactionComponent
},

{
path:'reports',
component:ReportsComponent
}

];