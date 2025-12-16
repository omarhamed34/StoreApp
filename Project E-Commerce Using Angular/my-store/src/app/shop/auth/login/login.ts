import { Component } from '@angular/core';
import { AuthService } from '../register/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  model = {
    email: '',
    password: ''
  };

  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submit() {
    this.loading = true;
    this.error = '';

    this.authService.login(this.model).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: err => {
        this.loading = false;
        this.error =
          err.error?.message || 'Invalid email or password';
      }
    });
  }
}
