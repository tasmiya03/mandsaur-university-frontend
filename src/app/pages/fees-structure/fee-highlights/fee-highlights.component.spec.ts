import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeHighlightsComponent } from './fee-highlights.component';

describe('FeeHighlightsComponent', () => {
  let component: FeeHighlightsComponent;
  let fixture: ComponentFixture<FeeHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeHighlightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
