import { Component } from '@angular/core';
import { DiceGameComponent } from './dice-game/dice-game';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DiceGameComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent { }
