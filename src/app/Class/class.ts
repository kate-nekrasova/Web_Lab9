import { Component } from '@angular/core';
import { Phone } from '../Class/phone';
import { Mobile } from '../Class/mobile';

@Component({
  selector: 'app-class',
  standalone: true, 
  imports: [],
  templateUrl: './Class.html',
  styleUrl: './Class.css',
})
export class Class {
  phone_show: string = ''
  mobile_show: string = '';
  mobile_model = '';
  calcPhones(k1: string, k2:string, model: string){
    try{
      let phone = new Phone(parseInt(k1));
      let mobile = new Mobile(parseInt(k2), model);
      this.phone_show = 'Ціна = ' + phone.Price();
      this.mobile_show = 'Ціна = ' + mobile.Price();
      this.mobile_model = model;
    }
    catch{
      throw 'Помилка у вхідних даних!';
    }
  }
}
