import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptAboutComponent } from './dept-about.component';

describe('DeptAboutComponent', () => {
  let component: DeptAboutComponent;
  let fixture: ComponentFixture<DeptAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptAboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
