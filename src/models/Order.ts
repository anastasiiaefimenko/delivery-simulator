import {Customer} from "./Customer";
import { Courier } from "./Courier";
import { OrderItem } from "./OrderItem";
import { OrderStatus } from "./OrderStatus";
import { DeliveryMethod } from "../delivery/DeliveryMethod";
 // Конструкция всего заказа как он собирается
 export class Order {
    private readonly id: number;//номер заказа
    private readonly customer: Customer; // покупатель 
    private readonly address: string;
private items: OrderItem[]=[];//список позиций и пока что он пустой
private deliveryMethod: DeliveryMethod|null=null;//тоже пока что пусто
private courier:Courier|null=null;
private status: OrderStatus=OrderStatus.CREATED
constructor(id: number, customer: Customer, address: string){
    if (address.trim ()=== ""){
        throw new Error ("Адресс доставки не может быть пустым ");
    }
    this.id =id;
    this.customer=customer;
    this.address=address.trim();
}
getId(): number {
        return this.id;
    }
 getCustomer(): Customer {
        return this.customer;
    }
 getAddress(): string {
        return this.address;
    }
     getDeliveryMethod(): DeliveryMethod|null {
        return this.deliveryMethod;
    }
     getCourier(): Courier|null {
        return this.courier;
    }
    getStatus():OrderStatus {
        return this.status;
    }
      // Возвращаем копию списка, чтобы его нельзя было изменить снаружи.
  getItems(): OrderItem[] {
    return [...this.items];
  }
  getItemsTotal(): number {
    let sum =0;
    for(const item of this.items){//суммируем стоимомть позиций
         sum += item.getTotal();
    }
    return sum;
  }
  getDeliveryCost(): number {
    if (this.deliveryMethod === null) {// рассчитываем стоимост доставки 
      return 0;
    }
    return this.deliveryMethod.calculateCost(this.getItemsTotal());
  }
  // доставка плюс товары 
  getTotalCost(): number {
    return this.getItemsTotal() + this.getDeliveryCost();
  }
   //дабавляем позицию если закз создан
  addItem(item: OrderItem): void {
    if (this.status !== OrderStatus.CREATED) {
      throw new Error("Добавлять товары можно только в новый заказ");
    }
    this.items.push(item);
  }
}
 