import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacPdfComponent } from './iqac-pdf.component';

describe('IqacPdfComponent', () => {
  let component: IqacPdfComponent;
  let fixture: ComponentFixture<IqacPdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacPdfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacPdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
