import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DrawerService {
  private drawerOpenedSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  drawerOpened$: Observable<boolean> = this.drawerOpenedSubject.asObservable();

  constructor() { }

  toggleDrawer() {
    this.drawerOpenedSubject.next(!this.drawerOpenedSubject.value);
  }
}
