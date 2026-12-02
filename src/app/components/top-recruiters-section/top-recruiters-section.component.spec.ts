import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopRecruitersSectionComponent } from './top-recruiters-section.component';

describe('TopRecruitersSectionComponent', () => {
  let component: TopRecruitersSectionComponent;
  let fixture: ComponentFixture<TopRecruitersSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopRecruitersSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopRecruitersSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
