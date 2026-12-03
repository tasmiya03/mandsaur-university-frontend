import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmFaqComponent } from './adm-faq.component';

describe('AdmFaqComponent', () => {
  let component: AdmFaqComponent;
  let fixture: ComponentFixture<AdmFaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmFaqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
