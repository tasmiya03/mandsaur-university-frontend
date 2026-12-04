import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentsPlacementGalleryComponent } from './students-placement-gallery.component';

describe('StudentsPlacementGalleryComponent', () => {
  let component: StudentsPlacementGalleryComponent;
  let fixture: ComponentFixture<StudentsPlacementGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsPlacementGalleryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentsPlacementGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
