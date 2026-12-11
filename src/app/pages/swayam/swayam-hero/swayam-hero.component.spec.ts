import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamHeroComponent } from './swayam-hero.component';

describe('SwayamHeroComponent', () => {
  let component: SwayamHeroComponent;
  let fixture: ComponentFixture<SwayamHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
