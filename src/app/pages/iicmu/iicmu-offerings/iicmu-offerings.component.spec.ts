import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuOfferingsComponent } from './iicmu-offerings.component';

describe('IicmuOfferingsComponent', () => {
  let component: IicmuOfferingsComponent;
  let fixture: ComponentFixture<IicmuOfferingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuOfferingsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuOfferingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
