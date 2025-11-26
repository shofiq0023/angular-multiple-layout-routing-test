import {Component} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {AuthService} from '../../services/auth.service';

@Component({
	selector: 'app-dashboard-layout',
	imports: [
		RouterOutlet,
		RouterLink,
		RouterLinkActive
	],
	templateUrl: './dashboard-layout.component.html',
	styleUrl: './dashboard-layout.component.css'
})
export class DashboardLayoutComponent {
	constructor(private router: Router, private authService: AuthService) {
	}

	public logout(): void {
		if (this.authService.loggedOut()) {
			this.router.navigate(['/']);
		}
	}
}
