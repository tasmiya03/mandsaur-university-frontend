import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EeOverviewComponent } from './ee-overview.component';

describe('EeOverviewComponent', () => {
  let component: EeOverviewComponent;
  let fixture: ComponentFixture<EeOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EeOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EeOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
