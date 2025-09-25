import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'rollHistory',
  standalone: true
})
export class RollHistoryPipe implements PipeTransform {
  transform(history: number[][]): string {
    return history
      .map((roll, i) => `#${i + 1}: ${roll[0]} / ${roll[1]}`)
      .join(' | ');
  }
}