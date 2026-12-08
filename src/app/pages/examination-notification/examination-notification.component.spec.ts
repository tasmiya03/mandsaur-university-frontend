import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExaminationNotificationComponent } from './examination-notification.component';

describe('ExaminationNotificationComponent', () => {
  let component: ExaminationNotificationComponent;
  let fixture: ComponentFixture<ExaminationNotificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExaminationNotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExaminationNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
