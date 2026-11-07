import { DeliveryMethod } from "./DeliveryMethod";
export class PickupDelivery implements DeliveryMethod{
getName(): string{
    return "Самовывоз";
}
calculateCost(_itemsTotal:number):number{
    return 0;
}
getEstimatedTime(): string {
    return "выдача через 1 день";
}
requiresCourier():boolean{
    return false;
}
}