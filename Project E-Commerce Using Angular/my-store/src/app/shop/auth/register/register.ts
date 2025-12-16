import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
model = {
    email: '',
    password: ''
  };

  loading = false;
  errors: string[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submit() {
    this.loading = true;
    this.errors = [];

    this.authService.register(this.model).subscribe({
     next: () => {
  alert('✅ Registered Successfully');
  this.router.navigate(['/login']);
}
,
      error: err => {
        this.loading = false;
        console.log(err);
       this.errors = [];

if (Array.isArray(err.error)) {
  // Identity errors (Array)
  this.errors = err.error.map((e: any) => e.description);
}
else if (err.error?.errors) {
  // Validation errors object
  this.errors = (Object.values(err.error.errors) as string[][]).flat();

}
else if (err.error?.message) {
  this.errors.push(err.error.message);
}
else {
 alert('❌ Registration Failed');
}

      }
    });
  }
}
