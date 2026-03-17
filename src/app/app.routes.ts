import { Routes } from '@angular/router';
// import { LoginComponent } from './features/login/login.component';
// import { DashboardComponent } from './features/dashboard/dashboard.component';
import { AppLayoutComponent } from './shared/layout/app-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  // { path: 'login', component: LoginComponent },
    {
      path: 'login',
      loadComponent: () =>
        import('./features/login/login.component')
          .then(c => c.LoginComponent)
    },

  {
    path: '',
    component: AppLayoutComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard], 
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },  // ⭐ ADD THIS
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes')
            .then(m => m.DASHBOARD_ROUTES)
      },
      {
        path: 'forms',
        loadChildren: () =>
          import('./features/forms/forms.routes')
      .then(m => m.FORMS_ROUTES),
      // canActivate: [roleGuard],
      // data: { roles: ['admin'] }
    }
    ]
  },

  { path: '**', redirectTo: 'login' }  // ⭐ safer
];