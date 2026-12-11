import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuComponent } from './iicmu.component';

describe('IicmuComponent', () => {
  let component: IicmuComponent;
  let fixture: ComponentFixture<IicmuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
