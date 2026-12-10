import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EligibilityEntranceExamsComponent } from './eligibility-entrance-exams.component';

describe('EligibilityEntranceExamsComponent', () => {
  let component: EligibilityEntranceExamsComponent;
  let fixture: ComponentFixture<EligibilityEntranceExamsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EligibilityEntranceExamsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EligibilityEntranceExamsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
