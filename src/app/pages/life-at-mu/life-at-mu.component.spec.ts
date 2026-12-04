import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifeAtMuComponent } from './life-at-mu.component';

describe('LifeAtMuComponent', () => {
  let component: LifeAtMuComponent;
  let fixture: ComponentFixture<LifeAtMuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifeAtMuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifeAtMuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
