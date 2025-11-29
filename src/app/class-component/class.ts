
import { Component } from '@angular/core';
import { Phone } from '../Class/phone';
import { Mobile } from '../Class/mobile';

@Component({
  selector: 'app-class',
  imports: [],
  templateUrl: './class.html',
  styleUrls: ['./class.css'], 
})
export class ClassComponent {
  phone_show: string = '';
  mobile_show: string = '';
  mobile_model: string = '';

  calcPhones(k1: string, k2: string, model: string) {
    try {
      const phone = new Phone(parseInt(k1));
      const mobile = new Mobile(parseInt(k2), model);
      this.phone_show = 'Ціна = ' + phone.Price();
      this.mobile_show = 'Ціна = ' + mobile.Price();
      this.mobile_model = model;
    } catch {
      throw 'Помилка у вхідних даних!';
    }
  }
}
