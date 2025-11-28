export class Phone{
    k: number;

    constructor(k1: number){
        if(k1>0){
            this.k = k1;
        }
        else{
            this.k = 1;
        }
    }
    Price(){
        return 40*Math.log(this.k);
    }
}
