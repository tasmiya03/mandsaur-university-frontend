import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampusSectionComponent } from './campus-section.component';

describe('CampusSectionComponent', () => {
  let component: CampusSectionComponent;
  let fixture: ComponentFixture<CampusSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampusSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampusSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
