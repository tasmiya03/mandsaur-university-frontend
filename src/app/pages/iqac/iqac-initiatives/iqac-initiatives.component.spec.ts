import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacInitiativesComponent } from './iqac-initiatives.component';

describe('IqacInitiativesComponent', () => {
  let component: IqacInitiativesComponent;
  let fixture: ComponentFixture<IqacInitiativesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacInitiativesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacInitiativesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
