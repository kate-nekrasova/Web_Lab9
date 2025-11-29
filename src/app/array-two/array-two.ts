import { Component } from '@angular/core';
import { ArrayTwo } from '../Class/arrayTwo';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-array-two',
  imports: [CommonModule],
  templateUrl: './array-two.html',
  styleUrl: './array-two.css',
})
export class ArrayTwoComponent {
  
    arrayTwo: ArrayTwo = new ArrayTwo();
    calculate() {
    this.arrayTwo.find();
  }
}
