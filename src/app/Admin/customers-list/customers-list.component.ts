import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { UserService } from 'src/app/Services/user.service';
import { User } from './user.model';

@Component({
  selector: 'app-customers-list',
  templateUrl: './customers-list.component.html',
  styleUrls: ['./customers-list.component.css']
})
export class CustomersListComponent implements OnInit {
  users: User[] = [];
  dataSource: MatTableDataSource<User>;
  pageSize: number = 10;  // Page size
  pageIndex: number = 0;  // Initial page index
  totalUsers: number = 0;  // Total number of users
  isLoading: boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private userService: UserService) {
    this.dataSource = new MatTableDataSource<User>(this.users);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsersByPageNoAndSize(this.pageIndex + 1, this.pageSize).subscribe(
      (response: { userData: User[], userCount: number }) => {
        this.users = response.userData;
        this.totalUsers = response.userCount;
        this.dataSource.data = this.users;
        this.isLoading = false;
      },
      error => {
        console.error('Error fetching users:', error);
        this.isLoading = false;
      }
    );
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
}

