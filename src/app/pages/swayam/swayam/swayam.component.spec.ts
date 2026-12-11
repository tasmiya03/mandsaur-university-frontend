import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamComponent } from './swayam.component';

describe('SwayamComponent', () => {
  let component: SwayamComponent;
  let fixture: ComponentFixture<SwayamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
