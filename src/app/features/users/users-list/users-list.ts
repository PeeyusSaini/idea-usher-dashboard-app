import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../users.service';
import { User } from '../../../core/models/user.model';
import { BehaviorSubject, catchError, combineLatest, debounceTime, distinctUntilChanged, map, of, startWith } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrls: ['./users-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {

  private usersService = inject(UsersService);
  private router = inject(Router);

  // UI State
  loading = true;
  error = '';

  // Search
  private searchSubject = new BehaviorSubject<string>('');
  search$ = this.searchSubject.asObservable().pipe(
   map(v => v.trim().toLowerCase()),
   debounceTime(300),
   distinctUntilChanged()
  );

  // Pagination
  pageSize = 5;
  currentPage = 1;
  private pageSubject = new BehaviorSubject<number>(1);
  page$ = this.pageSubject.asObservable();

  users$ = this.usersService.getUsers().pipe(
    catchError(() => {
      this.error = 'Failed to load users';
      this.loading = false;
      return of([]);
    })
  );



filteredUsers$ = combineLatest([this.users$, this.search$]).pipe(
  map(([users, search]) => {

    const term = search.toLowerCase();

    return users.filter(u =>
      u.name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term) ||
      u.company?.name.toLowerCase().includes(term) ||
      u.address?.street.toLowerCase().includes(term) ||
      u.address?.city.toLowerCase().includes(term)
    );
  })
);


  paginatedUsers$ = combineLatest([this.filteredUsers$, this.page$]).pipe(
    map(([users, page]) => {
      const start = (page - 1) * this.pageSize;
      return users.slice(start, start + this.pageSize);
    }),
    startWith([])
  );

  totalPages$ = this.filteredUsers$.pipe(
    map(users => Math.ceil(users.length / this.pageSize))
  );

  constructor() {
    this.users$.subscribe(() => this.loading = false);
  }

  onSearch(event: Event) {
    let value = (event.target as HTMLInputElement).value;
    this.searchSubject.next(value);
    this.pageSubject.next(1); // reset page
  }

  changePage(page: number) {
  this.currentPage = page;
  this.pageSubject.next(page);
}


  viewUser(id: number) {
    this.router.navigate(['/users', id]);
  }

  trackById(index: number, user: User) {
    return user.id;
  }


}
