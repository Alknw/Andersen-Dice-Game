import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-roll-control',
  standalone: true,
  templateUrl: './roll-control.html',
  styleUrls: ['./roll-control.scss']
})
export class RollControlComponent {
  @Input() isWin: boolean = false;
  @Output() roll = new EventEmitter<void>();

  onRollClick() {
    this.roll.emit();
  }
}
