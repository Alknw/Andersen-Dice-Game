import { Component, OnInit } from '@angular/core';
import { RollControlComponent } from '../roll-control/roll-control';
import { RollHistoryPipe } from '../roll-history-pipe';

@Component({
  selector: 'app-dice-game',
  standalone: true,
  imports: [RollControlComponent, RollHistoryPipe],
  templateUrl: './dice-game.html',
  styleUrls: ['./dice-game.scss']
})
export class DiceGameComponent implements OnInit {
  currentRoll: number[] = [];
  history: number[][] = [];

  ngOnInit() {
    this.rollDice();
  }

  rollDice() {
    const die1 = this.getRandomDice();
    const die2 = this.getRandomDice();
    this.currentRoll = [die1, die2];

    // ✅ push a copy of the roll, not the reference
    this.history = [...this.history, [...this.currentRoll]];
  }

  getRandomDice(): number {
    return Math.floor(Math.random() * 6) + 1;
  }

  get isWin(): boolean {
    return this.currentRoll[0] + this.currentRoll[1] === 7;
  }
}
