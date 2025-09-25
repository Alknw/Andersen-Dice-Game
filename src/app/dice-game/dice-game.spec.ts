import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiceGameComponent } from './dice-game';
import { RollControlComponent } from '../roll-control/roll-control';
import { RollHistoryPipe } from '../roll-history-pipe';

describe('DiceGameComponent', () => {
  let component: DiceGameComponent;
  let fixture: ComponentFixture<DiceGameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiceGameComponent, RollControlComponent, RollHistoryPipe]
    }).compileComponents();

    fixture = TestBed.createComponent(DiceGameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the dice game component', () => {
    expect(component).toBeTruthy();
  });

  it('should roll dice and update currentRoll with 2 numbers between 1 and 6', () => {
    component.rollDice();
    expect(component.currentRoll.length).toBe(2);
    expect(component.currentRoll[0]).toBeGreaterThanOrEqual(1);
    expect(component.currentRoll[0]).toBeLessThanOrEqual(6);
    expect(component.currentRoll[1]).toBeGreaterThanOrEqual(1);
    expect(component.currentRoll[1]).toBeLessThanOrEqual(6);
  });

  it('should push each roll into history', () => {
    const prevLength = component.history.length;
    component.rollDice();
    expect(component.history.length).toBe(prevLength + 1);
  });

  it('should detect win when sum of dice equals 7', () => {
    component.currentRoll = [3, 4]; // force 7
    expect(component.isWin).toBeTrue();

    component.currentRoll = [2, 2]; // force not 7
    expect(component.isWin).toBeFalse();
  });
});
