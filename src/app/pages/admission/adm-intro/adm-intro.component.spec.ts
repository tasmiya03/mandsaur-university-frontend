import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmIntroComponent } from './adm-intro.component';

describe('AdmIntroComponent', () => {
  let component: AdmIntroComponent;
  let fixture: ComponentFixture<AdmIntroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmIntroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmIntroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
