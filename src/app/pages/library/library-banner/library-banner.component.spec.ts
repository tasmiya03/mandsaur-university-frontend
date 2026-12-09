import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryBannerComponent } from './library-banner.component';

describe('LibraryBannerComponent', () => {
  let component: LibraryBannerComponent;
  let fixture: ComponentFixture<LibraryBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryBannerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
