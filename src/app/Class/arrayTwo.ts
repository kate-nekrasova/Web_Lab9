//10. Дано цілочисельний масив В [1..5, 1..5]. Знайти найменший елемент масиву
//і повідомити його розташування щодо правої діагоналі.
import {randomInt} from './randomInt';
export class ArrayTwo{
    a: number[][]=[];
    resul: string='';
    constructor(){
        this.a = [];
    }
    getArray(){
        this.a = [];
        let rnd = new randomInt();
        for(let i = 0; i<5;i++){
            this.a[i]=[];
            for(let j=0; j<5;j++){
                this.a[i][j]=rnd.randomInteger(-10,10);
            }
        }
        this.resul='';
    }

    find(){
        let minVal = this.a[0][0];
        let minRow = 0;
        let minCol = 0;

        for(let i = 0; i<5;i++){
            for(let j=0; j<5;j++){
                if(this.a[i][j] < minVal){
                    minVal = this.a[i][j];
                    minRow  = i;
                    minCol = j;
                }
            }
        }
        if (minCol === 4 - minRow) {
            this.resul= "на побічній діагоналі";
        }
        if (minCol > 4 - minRow) {
           this.resul="вище правої побічної діагоналі";
        }else{
           this.resul= "нижче побічної діагоналі";
        }
    }
}