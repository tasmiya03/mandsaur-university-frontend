import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmFormAsideComponent } from './adm-form-aside.component';

describe('AdmFormAsideComponent', () => {
  let component: AdmFormAsideComponent;
  let fixture: ComponentFixture<AdmFormAsideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmFormAsideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmFormAsideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
