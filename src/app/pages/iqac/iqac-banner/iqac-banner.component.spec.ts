import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacBannerComponent } from './iqac-banner.component';

describe('IqacBannerComponent', () => {
  let component: IqacBannerComponent;
  let fixture: ComponentFixture<IqacBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
