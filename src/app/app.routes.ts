import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/auth/login/login';
import { userResolver } from './features/users/user.resolver';
import { NotFoundComponent } from './features/page-not-found/page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
  path: 'users',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/users/users-list/users-list')
      .then(m => m.UsersListComponent)
  },
  {
  path: 'users/:id',
  canActivate: [authGuard],
  resolve: { user: userResolver },
  loadComponent: () =>
    import('./features/users/user-details/user-details.component')
      .then(m => m.UserDetailsComponent)
},
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent }
];
