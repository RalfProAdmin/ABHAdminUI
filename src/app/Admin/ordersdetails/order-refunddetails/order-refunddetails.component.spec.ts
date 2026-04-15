import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderRefunddetailsComponent } from './order-refunddetails.component';

describe('OrderRefunddetailsComponent', () => {
  let component: OrderRefunddetailsComponent;
  let fixture: ComponentFixture<OrderRefunddetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OrderRefunddetailsComponent]
    });
    fixture = TestBed.createComponent(OrderRefunddetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
