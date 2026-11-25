import {Customer} from "./Customer";
import { Courier } from "./Courier";
import { OrderItem } from "./OrderItem";
import { OrderStatus, ALLOWED_TRANSITIONS} from "./OrderStatus";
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
       if (!Order.isValidAddress(address)) {
      throw new Error("Адрес доставки не может быть пустым");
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
   //дабавляем позицию если заказ создан
  addItem(item: OrderItem): void {
    if (this.status !== OrderStatus.CREATED) {
      throw new Error("Добавлять товары можно только в новый заказ");
    }
    this.items.push(item);
  }
    // Выбрать способ доставки
  setDeliveryMethod(method: DeliveryMethod): void {
    if (this.status !== OrderStatus.CREATED) {
      throw new Error("Способ доставки можно менять только у нового заказа");
    }
    if (!method.requiresCourier() && this.courier !== null) {
      this.courier.release();
      this.courier = null;
    }
    this.deliveryMethod = method;
  }
    // Назначить курьера, если способ доставки это предусматривает
  assignCourier(courier: Courier): void {
    if (this.deliveryMethod === null) {
      throw new Error("Сначала выберите способ доставки");
    }
    if (!this.deliveryMethod.requiresCourier()) {
      throw new Error(`Для способа "${this.deliveryMethod.getName()}" курьер не нужен`);
    }
    if (this.status !== OrderStatus.CREATED && this.status !== OrderStatus.CONFIRMED) {
      throw new Error("Курьера можно назначить только до отправки заказа");
    }
    courier.takeOrder();
    if (this.courier !== null) {
      this.courier.release();
    }
    this.courier = courier;
  }
   getNextStatuses(): OrderStatus[] {
    return ALLOWED_TRANSITIONS[this.status];
  }

  //Сменить статус 
  changeStatus(newStatus: OrderStatus): void {
    if (!this.getNextStatuses().includes(newStatus)) {
      throw new Error(`Нельзя перейти из статуса "${this.status}" в "${newStatus}"`);
    }

    if (newStatus === OrderStatus.CONFIRMED) {
      if (this.items.length === 0) {
        throw new Error("Нельзя подтвердить пустой заказ");
      }
      if (this.deliveryMethod === null) {
        throw new Error("Нельзя подтвердить заказ без способа доставки");
      }
    }

    if (newStatus === OrderStatus.IN_DELIVERY) {
      if (this.deliveryMethod !== null && this.deliveryMethod.requiresCourier() && this.courier === null) {
        throw new Error("Нельзя отправить заказ: не назначен курьер");
      }
    }

    if (newStatus === OrderStatus.DELIVERED || newStatus === OrderStatus.CANCELLED) {
      if (this.courier !== null) {
        this.courier.release();
      }
    }

    this.status = newStatus;
  }
   
  static isValidAddress(address: string): boolean {
    return address.trim() !== "";
  }
}
 