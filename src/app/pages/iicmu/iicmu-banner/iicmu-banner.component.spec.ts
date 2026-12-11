import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuBannerComponent } from './iicmu-banner.component';

describe('IicmuBannerComponent', () => {
  let component: IicmuBannerComponent;
  let fixture: ComponentFixture<IicmuBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
