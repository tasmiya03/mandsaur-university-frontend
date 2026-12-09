import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChancellorMessageComponent } from './chancellor-message.component';

describe('ChancellorMessageComponent', () => {
  let component: ChancellorMessageComponent;
  let fixture: ComponentFixture<ChancellorMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChancellorMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChancellorMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
