import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeBannerComponent } from './ee-banner.component';

describe('EeBannerComponent', () => {
  let component: EeBannerComponent;
  let fixture: ComponentFixture<EeBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
