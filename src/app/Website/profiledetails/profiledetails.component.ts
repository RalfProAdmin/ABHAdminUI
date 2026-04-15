import { Component } from '@angular/core';
import { User } from 'src/app/Admin/customers-list/user.model';
import { AuthService } from 'src/app/Services/auth.service';
import { UserService } from 'src/app/Services/user.service';

@Component({
  selector: 'app-profiledetails',
  templateUrl: './profiledetails.component.html',
  styleUrls: ['./profiledetails.component.css']
})
export class ProfiledetailsComponent {
  addresses: User[] = []; // Initialize addresses array
  name: string = '';
  mobile: string = '';
  email: string = '';
  showEditAccountPage: boolean = false;

  constructor(private authService: AuthService, private userService: UserService) {}

  ngOnInit() {
    this.getUserData();
  }

  getUserData() {
    const userId = this.authService.getUserId();
    if (userId) {
      this.userService.getUsers().subscribe((users: User[]) => {
        const currentUser = users.find(user => user.userId === userId);
        if (currentUser) {
          this.addresses = [currentUser]; // Set addresses to an array containing the current user
        }
      });
    }
  }

  showEditAccount(){
    this.showEditAccountPage = true;
  }

}
