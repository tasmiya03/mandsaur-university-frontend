import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptAlumniComponent } from './dept-alumni.component';

describe('DeptAlumniComponent', () => {
  let component: DeptAlumniComponent;
  let fixture: ComponentFixture<DeptAlumniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptAlumniComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptAlumniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
