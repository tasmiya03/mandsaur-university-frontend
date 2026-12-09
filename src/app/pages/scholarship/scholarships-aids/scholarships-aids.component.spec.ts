import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipsAidsComponent } from './scholarships-aids.component';

describe('ScholarshipsAidsComponent', () => {
  let component: ScholarshipsAidsComponent;
  let fixture: ComponentFixture<ScholarshipsAidsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipsAidsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipsAidsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
