import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuFacilitiesComponent } from './iicmu-facilities.component';

describe('IicmuFacilitiesComponent', () => {
  let component: IicmuFacilitiesComponent;
  let fixture: ComponentFixture<IicmuFacilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuFacilitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuFacilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
