import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChancellorCtaComponent } from './chancellor-cta.component';

describe('ChancellorCtaComponent', () => {
  let component: ChancellorCtaComponent;
  let fixture: ComponentFixture<ChancellorCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChancellorCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChancellorCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
