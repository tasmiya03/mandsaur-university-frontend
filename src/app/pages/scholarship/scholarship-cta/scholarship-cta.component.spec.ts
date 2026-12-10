import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipCtaComponent } from './scholarship-cta.component';

describe('ScholarshipCtaComponent', () => {
  let component: ScholarshipCtaComponent;
  let fixture: ComponentFixture<ScholarshipCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
