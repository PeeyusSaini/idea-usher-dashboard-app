import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from './shared/loader/loader/loader.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,LoaderComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Assignment Dashboard');
   auth = inject(AuthService);
  isLoggedIn$ = this.auth.isLoggedIn$;

  logout() {
    this.auth.logout();
  }
}
