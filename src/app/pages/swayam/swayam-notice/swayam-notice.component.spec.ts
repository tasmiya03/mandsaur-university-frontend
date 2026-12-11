import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwayamNoticeComponent } from './swayam-notice.component';

describe('SwayamNoticeComponent', () => {
  let component: SwayamNoticeComponent;
  let fixture: ComponentFixture<SwayamNoticeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwayamNoticeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwayamNoticeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
