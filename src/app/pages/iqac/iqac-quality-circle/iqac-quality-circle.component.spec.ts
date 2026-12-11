import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacQualityCircleComponent } from './iqac-quality-circle.component';

describe('IqacQualityCircleComponent', () => {
  let component: IqacQualityCircleComponent;
  let fixture: ComponentFixture<IqacQualityCircleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacQualityCircleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacQualityCircleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
