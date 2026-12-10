import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipHeroComponent } from './scholarship-hero.component';

describe('ScholarshipHeroComponent', () => {
  let component: ScholarshipHeroComponent;
  let fixture: ComponentFixture<ScholarshipHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
