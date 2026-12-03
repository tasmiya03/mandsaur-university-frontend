import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptTestimonialsComponent } from './dept-testimonials.component';

describe('DeptTestimonialsComponent', () => {
  let component: DeptTestimonialsComponent;
  let fixture: ComponentFixture<DeptTestimonialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptTestimonialsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptTestimonialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
