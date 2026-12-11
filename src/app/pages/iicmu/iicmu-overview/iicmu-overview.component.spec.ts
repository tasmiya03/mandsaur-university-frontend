import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IicmuOverviewComponent } from './iicmu-overview.component';

describe('IicmuOverviewComponent', () => {
  let component: IicmuOverviewComponent;
  let fixture: ComponentFixture<IicmuOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IicmuOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IicmuOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
