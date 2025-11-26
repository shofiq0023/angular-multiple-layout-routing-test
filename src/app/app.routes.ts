import {Routes} from '@angular/router';
import {AuthLayoutComponent} from './layouts/auth-layout/auth-layout.component';
import {DashboardLayoutComponent} from './layouts/dashboard-layout/dashboard-layout.component';
import {authGuard} from './guards/auth.guard';
import {loginGuard} from './guards/login.guard';

export const routes: Routes = [
	// Handle routes for auth
	{
		path: '',
		component: AuthLayoutComponent,
		canActivate: [loginGuard],
		children: [
			{
				path: 'login',
				loadComponent: () => import('./pages/login/login.component').then(c => c.LoginComponent)
			},
			{
				path: '',
				redirectTo: 'login',
				pathMatch: 'full',
			}
		]
	},

	// Handle routes for dashboard
	{
		path: 'dashboard',
		component: DashboardLayoutComponent,
		canActivate: [authGuard],
		children: [
			{
				path: 'home',
				loadComponent: () => import('./pages/home/home.component').then(c => c.HomeComponent)
			},
			{
				path: 'settings',
				loadComponent: () => import('./pages/settings/settings.component').then(c => c.SettingsComponent)
			},
			{
				path: 'profile',
				loadComponent: () => import('./pages/profile/profile.component').then(c => c.ProfileComponent)
			},
			{
				path: '',
				redirectTo: 'home',
				pathMatch: 'full',
			}
		]
	},

	// Handle all other routes
	{
		path: '**',
		redirectTo: 'login',
		pathMatch: 'full',
	}
];
