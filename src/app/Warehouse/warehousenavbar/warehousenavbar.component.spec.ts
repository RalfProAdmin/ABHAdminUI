import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehousenavbarComponent } from './warehousenavbar.component';

describe('WarehousenavbarComponent', () => {
  let component: WarehousenavbarComponent;
  let fixture: ComponentFixture<WarehousenavbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WarehousenavbarComponent]
    });
    fixture = TestBed.createComponent(WarehousenavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
