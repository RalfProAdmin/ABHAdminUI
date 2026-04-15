import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhonedialogComponent } from './phonedialog.component';

describe('PhonedialogComponent', () => {
  let component: PhonedialogComponent;
  let fixture: ComponentFixture<PhonedialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PhonedialogComponent]
    });
    fixture = TestBed.createComponent(PhonedialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
