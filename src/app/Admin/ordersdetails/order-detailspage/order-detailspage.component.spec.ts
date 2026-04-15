import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderDetailspageComponent } from './order-detailspage.component';

describe('OrderDetailspageComponent', () => {
  let component: OrderDetailspageComponent;
  let fixture: ComponentFixture<OrderDetailspageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OrderDetailspageComponent]
    });
    fixture = TestBed.createComponent(OrderDetailspageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
