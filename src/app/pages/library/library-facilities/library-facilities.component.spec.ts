import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryFacilitiesComponent } from './library-facilities.component';

describe('LibraryFacilitiesComponent', () => {
  let component: LibraryFacilitiesComponent;
  let fixture: ComponentFixture<LibraryFacilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryFacilitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryFacilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
