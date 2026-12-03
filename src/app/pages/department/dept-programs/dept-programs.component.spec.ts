import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptProgramsComponent } from './dept-programs.component';

describe('DeptProgramsComponent', () => {
  let component: DeptProgramsComponent;
  let fixture: ComponentFixture<DeptProgramsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptProgramsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptProgramsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
