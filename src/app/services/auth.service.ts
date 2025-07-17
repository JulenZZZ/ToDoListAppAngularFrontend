import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private tokenKey = 'authToken';

  // Shows the user authentication status
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private http: HttpClient) { }

  isLoggedIn(): Observable<boolean>{
    return this.loggedIn.asObservable();
  }

  register(data: { email:string; name:string; password: string; }): Observable<any>{
    return this.http.post(`${this.apiUrl}/api/auth/register`, data);
  }

  login(data: { email:string; password: string; }): Observable<any>{
    return this.http.post< {token: string} >(`${this.apiUrl}/api/auth/login`, data).pipe(
      tap(response => {
        localStorage.setItem(this.tokenKey, response.token);
        this.loggedIn.next(true);
      })
    );
  }

  logout(): void{
    localStorage.removeItem(this.tokenKey);
    this.loggedIn.next(false);
  }

  getToken(): string | null{
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean{
    return this.hasToken();
  }
  
  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
