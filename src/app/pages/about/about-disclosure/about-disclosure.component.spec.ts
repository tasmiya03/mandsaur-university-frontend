import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutDisclosureComponent } from './about-disclosure.component';

describe('AboutDisclosureComponent', () => {
  let component: AboutDisclosureComponent;
  let fixture: ComponentFixture<AboutDisclosureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutDisclosureComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutDisclosureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
