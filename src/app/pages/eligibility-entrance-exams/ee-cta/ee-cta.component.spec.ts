import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeCtaComponent } from './ee-cta.component';

describe('EeCtaComponent', () => {
  let component: EeCtaComponent;
  let fixture: ComponentFixture<EeCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
