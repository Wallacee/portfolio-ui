import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserProfile } from '../models/user-profile.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserProfileService {

  private apiUrl = 'https://localhost:44339/api/UserProfile';

  constructor(private http: HttpClient) {}

  getProfile(id: string): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/${id}`);
  }
}
