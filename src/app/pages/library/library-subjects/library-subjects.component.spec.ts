import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibrarySubjectsComponent } from './library-subjects.component';

describe('LibrarySubjectsComponent', () => {
  let component: LibrarySubjectsComponent;
  let fixture: ComponentFixture<LibrarySubjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibrarySubjectsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibrarySubjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
