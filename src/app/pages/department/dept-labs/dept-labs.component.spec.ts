import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptLabsComponent } from './dept-labs.component';

describe('DeptLabsComponent', () => {
  let component: DeptLabsComponent;
  let fixture: ComponentFixture<DeptLabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptLabsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptLabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
