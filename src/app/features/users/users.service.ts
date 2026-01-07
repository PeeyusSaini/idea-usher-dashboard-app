import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../core/models/user.model';
import { Observable, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsersService {

  private api = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
  return this.http.get<User[]>(this.api).pipe(
    shareReplay(1)
  );
}
getUserById(id: number) {
  return this.http.get<User>(`${this.api}/${id}`);
}

}
