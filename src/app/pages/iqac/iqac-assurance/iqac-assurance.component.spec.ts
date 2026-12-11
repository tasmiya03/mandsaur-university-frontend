import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacAssuranceComponent } from './iqac-assurance.component';

describe('IqacAssuranceComponent', () => {
  let component: IqacAssuranceComponent;
  let fixture: ComponentFixture<IqacAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacAssuranceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
