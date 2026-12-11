import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IqacAboutComponent } from './iqac-about.component';

describe('IqacAboutComponent', () => {
  let component: IqacAboutComponent;
  let fixture: ComponentFixture<IqacAboutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IqacAboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IqacAboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
