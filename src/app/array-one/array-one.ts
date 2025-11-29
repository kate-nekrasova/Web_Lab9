import { Component } from '@angular/core';
import { ArrayOne } from '../Class/arrayOne';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-array-one',
  imports: [CommonModule],
  templateUrl: './array-one.html',
  styleUrl: './array-one.css',
})
export class ArrayOneComponent {

  arrayOne: ArrayOne = new ArrayOne();
  calculate() {
    this.arrayOne.minTemp();
  }
}
