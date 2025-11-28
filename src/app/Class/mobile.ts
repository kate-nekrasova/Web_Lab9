import {Phone} from './phone';
export class Mobile extends Phone{
    model: string;
    constructor(k1: number, model1: string){
        super(k1);
        this.model = model1;
    }
    override Price(){
        return 3*super.Price();
    }
}
