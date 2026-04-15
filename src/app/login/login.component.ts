import { Component, Inject, OnInit, HostListener } from '@angular/core';
import { AuthService } from '../Services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CookieService } from 'ngx-cookie-service'; // Import CookieService
import { CartService } from '../Services/cart.service'; // Import CartService

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  rightPanelActive: boolean = false;
  Email: string = '';
  Password: string = '';
  signupForm: FormGroup;
  passwordVisible: boolean = false;
  navbarColor: string = '';
  isMobileView: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private cookieService: CookieService, // Inject CookieService
    private cartService: CartService, // Inject CartService
    public dialogRef: MatDialogRef<LoginComponent>
  ) {
    this.signupForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    }, { validator: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    this.navbarColor = localStorage.getItem('navbarColor') || this.navbarColor;
    this.checkMobileView();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkMobileView();
  }

  checkMobileView() {
    this.isMobileView = window.innerWidth < 768;
  }

  updateNavbarColor(newColor: string) {
    this.navbarColor = newColor;
    console.log("Navbar color updated to: ", this.navbarColor);
  }

  login(): void {
    if (this.Email == '' && this.Password == '') {
      this.snackBar.open('Enter Credentials', 'Close', {
        duration: 3000,
      });
    } else if (this.Password == '') {
      this.snackBar.open('Enter Password', 'Close', {
        duration: 3000,
      });
    } else {
      this.authService.login({ Email: this.Email, Password: this.Password }).subscribe({
        next: (response: any) => {
          console.log(response);
          // Store token in local storage
          this.authService.storeToken(response.token);
          this.postCookiesToCart();
          this.clearCartCookies();
          this.dialog.closeAll();
          this.router.navigate(['/Products']).then(() => {
            setTimeout(() => {
              window.location.reload();
            }, 100);
          });
        },
        error: (error: any) => {
          console.error('Login error:', error);
          this.snackBar.open('Invalid Credentials!', 'Close', {
            duration: 3000,
          });
        }
      });
    }
  }

  postCookiesToCart(): void {
    const userId = this.authService.getUserId();
    const allCookies = this.cookieService.getAll();
    const cookieKeys = Object.keys(allCookies);
    
    if (cookieKeys.length === 0) {
      console.log("No items in the cart to post.");
      return;
    }

    cookieKeys.forEach((productId: string) => {
      const quantity = parseInt(allCookies[productId], 10);
      if (quantity > 0) {
        const cartItem = {
          userId: userId,
          productId: parseInt(productId, 10),
          quantity: quantity
        };
        this.cartService.addToCart(cartItem).subscribe(
          response => {
            console.log('Product added to cart:', response);
            this.cookieService.delete(productId);
          },
          error => {
            console.error('Error adding product to cart:', error);
          }
        );
      }
    });
  }

  clearCartCookies(): void {
    const allCookies = this.cookieService.getAll();
    Object.keys(allCookies).forEach((cookieKey: string) => {
      this.cookieService.delete(cookieKey);
    });
  }

  register(): void {
    if (this.signupForm.valid) {
      const user = this.signupForm.value;
      this.authService.register(user).subscribe({
        next: (response: any) => {
          console.log('Registration successful', response);
          this.snackBar.open('Registration successful', 'Close', {
            duration: 3000,
          });
          this.signupForm.reset();
          this.toggleSignIn();
        },
        error: (error: any) => {
          console.error('Registration error:', error);
          this.snackBar.open('Registration failed', 'Close', {
            duration: 3000,
          });
        }
      });
    }
  }

  toggleSignIn() {
    this.rightPanelActive = false;
  }

  toggleSignUp() {
    this.rightPanelActive = true;
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')!.value;
    const confirmPassword = form.get('confirmPassword')!.value;

    if (password !== confirmPassword) {
      form.get('confirmPassword')!.setErrors({ passwordMismatch: true });
    } else {
      form.get('confirmPassword')!.setErrors(null);
    }
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  close() {
    this.dialogRef.close();
  }
}
