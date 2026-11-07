import { DeliveryMethod } from "./DeliveryMethod";
export class StandardDelivery implements DeliveryMethod{
getName(): string{
    return "Стандартная доставка";
}
calculateCost(itemsTotal:number):number{
    if(itemsTotal>=3000){
        return 0;
    }
    return 300;
}
getEstimatedTime(): string {
    return "в течение дня с 10:00-23:00";
}
requiresCourier():boolean{
    return true;
}
}