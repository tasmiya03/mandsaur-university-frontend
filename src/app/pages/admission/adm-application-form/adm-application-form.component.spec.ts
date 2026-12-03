import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmApplicationFormComponent } from './adm-application-form.component';

describe('AdmApplicationFormComponent', () => {
  let component: AdmApplicationFormComponent;
  let fixture: ComponentFixture<AdmApplicationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmApplicationFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmApplicationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
