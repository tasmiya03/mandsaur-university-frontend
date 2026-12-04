import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhdEntranceExamComponent } from './phd-entrance-exam.component';

describe('PhdEntranceExamComponent', () => {
  let component: PhdEntranceExamComponent;
  let fixture: ComponentFixture<PhdEntranceExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhdEntranceExamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhdEntranceExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
