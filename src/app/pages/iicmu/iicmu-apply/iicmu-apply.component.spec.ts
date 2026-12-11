import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuApplyComponent } from './iicmu-apply.component';

describe('IicmuApplyComponent', () => {
  let component: IicmuApplyComponent;
  let fixture: ComponentFixture<IicmuApplyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuApplyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuApplyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
