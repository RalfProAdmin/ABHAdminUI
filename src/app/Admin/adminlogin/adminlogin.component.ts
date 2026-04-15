import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.loginForm.valid) {
      const { Email, Password } = this.loginForm.value;
      this.authService.login({ Email, Password }).subscribe({
        next: (response: any) => {
          console.log(response);
          // Store token in local storage
          this.authService.storeToken(response.token, true);
          // Redirect to a desired page after successful login
          if (response.roleId === '1') {
            this.router.navigate(['adminnavbar']),{ replaceUrl : true};
          }
        },
        error: (error: any) => {
          console.error('Login error:', error);
        }
      });
    }
  }
  


}
