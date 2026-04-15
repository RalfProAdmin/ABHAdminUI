import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewproductsbycategoriesComponent } from './viewproductsbycategories.component';

describe('ViewproductsbycategoriesComponent', () => {
  let component: ViewproductsbycategoriesComponent;
  let fixture: ComponentFixture<ViewproductsbycategoriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewproductsbycategoriesComponent]
    });
    fixture = TestBed.createComponent(ViewproductsbycategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
