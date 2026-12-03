import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptCareerComponent } from './dept-career.component';

describe('DeptCareerComponent', () => {
  let component: DeptCareerComponent;
  let fixture: ComponentFixture<DeptCareerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptCareerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptCareerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
