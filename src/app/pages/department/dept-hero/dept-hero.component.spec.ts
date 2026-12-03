import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptHeroComponent } from './dept-hero.component';

describe('DeptHeroComponent', () => {
  let component: DeptHeroComponent;
  let fixture: ComponentFixture<DeptHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeptHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeptHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
