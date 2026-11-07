import { DeliveryMethod } from "./DeliveryMethod";
export class ExpressDelivery implements DeliveryMethod {
  getName(): string{
    return "Экспресс доставка";
}
calculateCost(itemsTotal:number):number{
   return Math.round(600 + itemsTotal * 0.05); 
}
getEstimatedTime(): string {
    return "в течение часа ";
}
requiresCourier():boolean{
    return true;
}  

}