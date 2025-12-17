import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserserviceService } from '../../services/userservice.service';
import { User } from '../../Model/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  standalone:false
})
export class RegisterComponent {

  user: User = new User();
  errorMessage: string = "";
showSuccess: boolean = false; 
  constructor(private userService: UserserviceService, private router: Router) {}
isFormValid(): boolean {
  const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const mobilePattern = /^[0-9]{10}$/;

  return (
    !!this.user.name && this.user.name.trim().length >= 3 &&
    emailPattern.test(this.user.email || '') &&
    mobilePattern.test(this.user.mobile || '') &&
    !!this.user.password && this.user.password.length >= 6 &&
    !!this.user.role
  );
}

  registerUser() {

    // Name validation
    if (!this.user.name || this.user.name.trim().length < 3) {
      this.errorMessage = "Name must be at least 3 characters long";
      return;
    }

    // Email validation
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailPattern.test(this.user.email)) {
      this.errorMessage = "Enter a valid Gmail address (example@gmail.com)";
      return;
    }

    // Mobile validation
    const mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(this.user.mobile)) {
      this.errorMessage = "Mobile number must be exactly 10 digits";
      return;
    }

    // Password validation
    if (!this.user.password || this.user.password.length < 6) {
      this.errorMessage = "Password must be at least 6 characters long";
      return;
    }

    // Role validation
    if (!this.user.role || this.user.role === "") {
      this.errorMessage = "Please select a role";
      return;
    }

    // Clear error before API call
    this.errorMessage = "";

    this.userService.registerUser(this.user).subscribe(
      res => {
        this.showSuccess = true;

setTimeout(() => {
  this.router.navigate(['/login']); // or dashboard
}, 1200);
      },
      err => {
        console.error(err);
        this.errorMessage = "Registration failed! Try again.";
      }
    );
  }
}
