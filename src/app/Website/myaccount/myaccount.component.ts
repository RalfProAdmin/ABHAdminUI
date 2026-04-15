import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DrawerService } from 'src/app/drawer.service';

@Component({
  selector: 'app-myaccount',
  templateUrl: './myaccount.component.html',
  styleUrls: ['./myaccount.component.css']
})
export class MyaccountComponent {
  selectedMenuItem: string | null = 'profiledetails';

  constructor(private router: Router,
    private drawerService: DrawerService,
  ) {}
  // ngOnInit(): void {
  //  this.router.navigate(['/Profiledetails']);
  // }

  showDeliveryAddress() {
   
    this.selectedMenuItem = 'deliveryaddress';
  }
  
  
  showEditAccount() {
    this.selectedMenuItem = 'editAccount';
  }
  
  profiledetails(){
    this.selectedMenuItem = 'profiledetails';
  }
}
