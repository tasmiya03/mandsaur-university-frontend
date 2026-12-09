import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryQuoteComponent } from './library-quote.component';

describe('LibraryQuoteComponent', () => {
  let component: LibraryQuoteComponent;
  let fixture: ComponentFixture<LibraryQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
