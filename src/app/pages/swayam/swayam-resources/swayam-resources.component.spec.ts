import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamResourcesComponent } from './swayam-resources.component';

describe('SwayamResourcesComponent', () => {
  let component: SwayamResourcesComponent;
  let fixture: ComponentFixture<SwayamResourcesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamResourcesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamResourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
