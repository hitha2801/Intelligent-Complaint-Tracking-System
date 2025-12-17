import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../../services/userservice.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent implements OnInit {

  email: string = '';
  password: string = '';
  errorMessage: string = '';
  showSuccess: boolean = false;

  constructor(
    private userService: UserserviceService,
    private router: Router
  ) {}
isLoginFormValid(): boolean {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  return (
    emailPattern.test(this.email || '') &&
    !!this.password &&
    this.password.length >= 6
  );
}

  ngOnInit(): void {
    this.email = '';
    this.password = '';
    this.errorMessage = '';
  }

  loginUser() {

    const loginData = {
      email: this.email,
      password: this.password
    };

    this.userService.loginUser(loginData).subscribe(
      (res: any) => {

        // ✅ SAVE auth data
        localStorage.setItem('userId', res.id);
        localStorage.setItem('userName', res.name);
        localStorage.setItem('userRole', res.role);

        this.showSuccess = true;

        // ✅ Navigate AFTER small delay (optional)
        setTimeout(() => {

          if (res.role === 'USER') {
            this.router.navigate(['/user-dashboard']);
          } 
          else if (res.role === 'AGENT') {
            this.router.navigate(['/agent-dashboard']);
          } 
          else if (res.role === 'ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          }

        }, 800);

      },
      () => {
        this.errorMessage = 'Invalid credentials';
      }
    );
  }
}
