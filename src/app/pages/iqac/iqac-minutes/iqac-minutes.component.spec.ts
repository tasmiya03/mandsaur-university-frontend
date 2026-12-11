import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacMinutesComponent } from './iqac-minutes.component';

describe('IqacMinutesComponent', () => {
  let component: IqacMinutesComponent;
  let fixture: ComponentFixture<IqacMinutesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacMinutesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacMinutesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
