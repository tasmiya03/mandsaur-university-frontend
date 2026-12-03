import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptSubnavComponent } from './dept-subnav.component';

describe('DeptSubnavComponent', () => {
  let component: DeptSubnavComponent;
  let fixture: ComponentFixture<DeptSubnavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptSubnavComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptSubnavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
