import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipSupportComponent } from './scholarship-support.component';

describe('ScholarshipSupportComponent', () => {
  let component: ScholarshipSupportComponent;
  let fixture: ComponentFixture<ScholarshipSupportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipSupportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipSupportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
