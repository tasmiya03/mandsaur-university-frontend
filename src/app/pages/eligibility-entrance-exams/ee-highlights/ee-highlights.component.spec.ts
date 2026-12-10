import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeHighlightsComponent } from './ee-highlights.component';

describe('EeHighlightsComponent', () => {
  let component: EeHighlightsComponent;
  let fixture: ComponentFixture<EeHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeHighlightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
