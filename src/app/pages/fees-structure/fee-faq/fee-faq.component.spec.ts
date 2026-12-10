import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeFaqComponent } from './fee-faq.component';

describe('FeeFaqComponent', () => {
  let component: FeeFaqComponent;
  let fixture: ComponentFixture<FeeFaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeFaqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
