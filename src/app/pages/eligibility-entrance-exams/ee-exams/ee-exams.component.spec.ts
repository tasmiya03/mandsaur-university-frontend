import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeExamsComponent } from './ee-exams.component';

describe('EeExamsComponent', () => {
  let component: EeExamsComponent;
  let fixture: ComponentFixture<EeExamsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeExamsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeExamsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
