import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptPlacementsComponent } from './dept-placements.component';

describe('DeptPlacementsComponent', () => {
  let component: DeptPlacementsComponent;
  let fixture: ComponentFixture<DeptPlacementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptPlacementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptPlacementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
