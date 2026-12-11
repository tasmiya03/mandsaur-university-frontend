import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacListPanelComponent } from './iqac-list-panel.component';

describe('IqacListPanelComponent', () => {
  let component: IqacListPanelComponent;
  let fixture: ComponentFixture<IqacListPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacListPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacListPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
