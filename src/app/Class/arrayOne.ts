/*10. Дані про температуру повітря за декаду листопада зберігаються в масиві.
Визначити, скільки разів температура опускалася нижче -10 градусів.*/
import {randomInt} from './randomInt';
export class ArrayOne{
    a: number[]=[];
    count: number = 0;

    constructor(){
        this.a = [];
    }

    getArray(){
        this.a = [];
        let rnd = new randomInt();
        for(let i = 0; i<10; i++){
            this.a.push(rnd.randomInteger(-15, 15));
        }
    }
    minTemp(){
        this.count = 0;
        for(let i = 0; i<10; i++){
            if(this.a[i]<-10){
                this.count++;
            }
        }
    }
}