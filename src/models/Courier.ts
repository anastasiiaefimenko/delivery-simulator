//курьер
export class Courier{
    private readonly id : number;
    private readonly name: string;
    private busy: boolean=false;
    constructor(id:number, name:string ){
        if(name.trim()===""){
            throw new Error(" Имя курьера не может быть пустым");
        }
        this.id=id;
        this.name=name.trim();
    }

    getId():number{
        return this.id;
    }
    getName():string{
        return this.name;
    }
    getBusy():boolean{
        return this.busy;
    }
takeOrder() :void{
    if(this.busy){
throw new Error (` Курьер № ${this.id} ${this.name} уже занят другим заказом`);
    }
    this.busy=true;// теперь занят 
}

    release():void{
        this.busy=false;//меняем статус курьера на освобождение 
    }
    toString(): string {
        const state =this.busy? "занят":" свободен";
        return `№`+" "+this.id+" "+this.name+"-"+state;
    }
}