import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamIntroComponent } from './swayam-intro.component';

describe('SwayamIntroComponent', () => {
  let component: SwayamIntroComponent;
  let fixture: ComponentFixture<SwayamIntroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamIntroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamIntroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
