import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuCtaComponent } from './iicmu-cta.component';

describe('IicmuCtaComponent', () => {
  let component: IicmuCtaComponent;
  let fixture: ComponentFixture<IicmuCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
