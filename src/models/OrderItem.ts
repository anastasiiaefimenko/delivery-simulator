//позиция заказа
export class OrderItem{
    private readonly productName: string;
    private readonly quantity: number;
    private readonly price: number;
    constructor(productName:string, quantity:number, price:number){
        if (productName.trim()===""){
            throw new Error("Название не может быть пустым");
        }
        if (quantity<=0 ||!Number.isInteger(quantity) ){
            throw new Error(" Введите верное количество");
        }
        if(price<=0){
            throw new Error ("Цена не может быть отрицательной");
        }
    this.productName=productName.trim();
    this.quantity=quantity;
    this.price=price;
    }
    getTotal():number{
        return this.price*this.quantity;
    }
    getProductName(): string{
        return this.productName;
    }
    getPrice(): number{
        return this.price;
    }
    getQuantity():number{
        return this.quantity;
    }
    toString():string{
        return `${this.productName} х${this.quantity} по ${this.price}=${this.getTotal()}P`;

    }

}