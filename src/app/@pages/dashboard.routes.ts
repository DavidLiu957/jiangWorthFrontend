import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component'; // 內含 <ngx-layout> 與 <router-outlet> 的外框元件
// import { LoginGuard } from '@common/guards/login.guard'; // 請依你實際路徑調整

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [{
        path: 'dashboard',
        children: [],
      },
      // loadChidren example
      {
        path: 'element',
        loadChildren: () =>
          import('@pages/element/element.routes').then(
            (m) => m.ELEMENT_ROUTES
          ),
        // canActivate: [LoginGuard],
      },
      // loadComponent example
      {
        path: 'element2',
        loadComponent: () =>
          import('@pages/element2/element2.component').then(
            (m) => m.Element2Component
          ),
        // canActivate: [LoginGuard],
      },
      {
        path: 'element-table',
        loadComponent: () =>
          import('@pages/element-table/table-element.component').then(
            (m) => m.TableElementComponent
          ),
        // canActivate: [LoginGuard],
      },
      { path: '', redirectTo: 'element', pathMatch: 'full' },
    ],
  },
];