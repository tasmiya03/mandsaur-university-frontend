import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacCompositionComponent } from './iqac-composition.component';

describe('IqacCompositionComponent', () => {
  let component: IqacCompositionComponent;
  let fixture: ComponentFixture<IqacCompositionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacCompositionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacCompositionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
