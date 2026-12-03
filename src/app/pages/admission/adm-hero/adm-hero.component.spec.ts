import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmHeroComponent } from './adm-hero.component';

describe('AdmHeroComponent', () => {
  let component: AdmHeroComponent;
  let fixture: ComponentFixture<AdmHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
