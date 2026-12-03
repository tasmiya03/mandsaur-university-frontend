import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmJourneyComponent } from './adm-journey.component';

describe('AdmJourneyComponent', () => {
  let component: AdmJourneyComponent;
  let fixture: ComponentFixture<AdmJourneyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmJourneyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmJourneyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
