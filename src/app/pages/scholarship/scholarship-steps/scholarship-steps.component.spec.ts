import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipStepsComponent } from './scholarship-steps.component';

describe('ScholarshipStepsComponent', () => {
  let component: ScholarshipStepsComponent;
  let fixture: ComponentFixture<ScholarshipStepsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipStepsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipStepsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
