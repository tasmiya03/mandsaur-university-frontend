import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuEligibilityComponent } from './iicmu-eligibility.component';

describe('IicmuEligibilityComponent', () => {
  let component: IicmuEligibilityComponent;
  let fixture: ComponentFixture<IicmuEligibilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuEligibilityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuEligibilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
