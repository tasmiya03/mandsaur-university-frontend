import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentsTestimonialsComponent } from './students-testimonials.component';

describe('StudentsTestimonialsComponent', () => {
  let component: StudentsTestimonialsComponent;
  let fixture: ComponentFixture<StudentsTestimonialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsTestimonialsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentsTestimonialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
