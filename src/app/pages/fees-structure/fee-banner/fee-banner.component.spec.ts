import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeBannerComponent } from './fee-banner.component';

describe('FeeBannerComponent', () => {
  let component: FeeBannerComponent;
  let fixture: ComponentFixture<FeeBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
