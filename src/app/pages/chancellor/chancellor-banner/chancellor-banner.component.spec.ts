import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChancellorBannerComponent } from './chancellor-banner.component';

describe('ChancellorBannerComponent', () => {
  let component: ChancellorBannerComponent;
  let fixture: ComponentFixture<ChancellorBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChancellorBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChancellorBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
