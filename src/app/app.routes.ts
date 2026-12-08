import { Routes } from '@angular/router';
import { LayoutComponent } from '@theme/layout/layout.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    {
        path: 'login',
        // 若 LoginComponent 已改為 standalone: true，推薦用 loadComponent 懶載入（效能較好）
        loadComponent: () =>
            import('./@pages/login/login.component').then((m) => m.LoginComponent),
    },
    {
        path: 'pages',
        // 原本載入 DashboardModule，新版改為直接載入子路由設定檔（如 pages.routes.ts）
        loadChildren: () =>
            import('@pages/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
    },
    // 建議補上萬用路由，避免輸入無效網址時畫面空白
    { path: '**', redirectTo: 'login' },
    // {
    //     path: '',
    //     component: LayoutComponent,
    //     children: [
    //         // 你的子頁面路由放這裡
    //     ],
    // },
];