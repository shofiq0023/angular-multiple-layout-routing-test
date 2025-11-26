import {Injectable} from '@angular/core';

@Injectable({
	providedIn: 'root'
})
export class AuthService {

	constructor() {
	}

	public loggedIn(): boolean {
		try {
			localStorage.setItem('loggedIn', 'true');
			return true;
		} catch (error) {
			console.log(error);
			return false;
		}
	}

	public loggedOut(): boolean {
		try {
			localStorage.clear();
			return true;
		} catch (error) {
			console.log(error);
			return false;
		}
	}

	public isUserLoggedIn(): boolean {
		const loggedIn = localStorage.getItem('loggedIn');

		return loggedIn != null;
	}
}
