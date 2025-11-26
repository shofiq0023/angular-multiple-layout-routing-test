import {Component} from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../../services/auth.service';
import {FormsModule} from '@angular/forms';

@Component({
	selector: 'app-login',
	imports: [FormsModule],
	templateUrl: './login.component.html',
	styleUrl: './login.component.css'
})
export class LoginComponent {
	public userEmail?: string;
	public password?: string;

	constructor(private router: Router, private authService: AuthService) {
	}

	public login(): void {
		if (this.authService.loggedIn()) {
			this.router.navigate(['dashboard', 'profile']);
		}
	}

	public isFormSubmittable(): boolean {
		return !(this.userEmail !== undefined && this.userEmail !== '') || !(this.password !== undefined && this.password !== '');
	}
}
