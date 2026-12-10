import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScholarshipDownloadComponent } from './scholarship-download.component';

describe('ScholarshipDownloadComponent', () => {
  let component: ScholarshipDownloadComponent;
  let fixture: ComponentFixture<ScholarshipDownloadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipDownloadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScholarshipDownloadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
