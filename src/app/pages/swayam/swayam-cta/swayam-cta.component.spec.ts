import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamCtaComponent } from './swayam-cta.component';

describe('SwayamCtaComponent', () => {
  let component: SwayamCtaComponent;
  let fixture: ComponentFixture<SwayamCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
