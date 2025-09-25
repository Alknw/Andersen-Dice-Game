import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RollControlComponent } from './roll-control';

describe('RollControl', () => {
  let component: RollControlComponent;
  let fixture: ComponentFixture<RollControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RollControlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RollControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
