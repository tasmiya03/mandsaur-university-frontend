import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryStatsComponent } from './library-stats.component';

describe('LibraryStatsComponent', () => {
  let component: LibraryStatsComponent;
  let fixture: ComponentFixture<LibraryStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryStatsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
