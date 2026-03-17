import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TokenService } from './token.service';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(
    private http: HttpClient,
    private tokenService: TokenService
  ) {}

  login(email: string, password: string, remember: boolean) {
    return this.http.get<any[]>('/assets/data/users.json').pipe(
      map(users => {
        const user = users.find(u => 
          u.email === email && u.password === password
        );

        if (!user) {
          throw new Error('Invalid credentials');
        }

        // Fake JWT token
        const fakeToken = btoa(JSON.stringify(user));

        this.tokenService.setToken(fakeToken, remember);

        localStorage.setItem('user', JSON.stringify(user));

        return user;
      })
    );
  }

  logout() {
    this.tokenService.clear();
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return this.tokenService.isLoggedIn();
  }

  getRole(): string | null {
    const user = this.tokenService.getUser();
    return user?.role ?? null;
  }

  getUser() {
     return this.tokenService.getUser();
  }

  getCurrentUser() {
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }
}