import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeEligibilityTableComponent } from './ee-eligibility-table.component';

describe('EeEligibilityTableComponent', () => {
  let component: EeEligibilityTableComponent;
  let fixture: ComponentFixture<EeEligibilityTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeEligibilityTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeEligibilityTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
