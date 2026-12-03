import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../enviroments/enviroments.prod';
import { UserInfo } from '../models/auth';
import { AuthService } from './auth.service';

/** The signed-in user's own account: name, password, verification, data export and deletion. */
@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly apiUrl = `${environment.apiUrl}/api/account`;

  updateName(name: string): Observable<UserInfo> {
    return this.http.put<UserInfo>(`${this.apiUrl}/name`, { name }).pipe(tap(user => this.auth.setUser(user)));
  }

  /** Other devices are signed out; this one gets new session cookies. */
  changePassword(currentPassword: string, newPassword: string): Observable<void> {
    return this.http.put(`${this.apiUrl}/password`, { currentPassword, newPassword }).pipe(map(() => undefined));
  }

  sendVerificationEmail(language: string): Observable<void> {
    return this.http.post(`${this.apiUrl}/verification-email`, { language }).pipe(map(() => undefined));
  }

  exportData(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export`, { responseType: 'blob' });
  }

  deleteAccount(password: string): Observable<void> {
    return this.http.delete(this.apiUrl, { body: { password } }).pipe(
      tap(() => this.auth.endSession()),
      map(() => undefined)
    );
  }
}
