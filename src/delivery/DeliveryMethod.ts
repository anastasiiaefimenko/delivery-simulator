export interface DeliveryMethod{
    getName(): string;
    calculateCost(itemsTotal:number):number;
    getEstimatedTime():string;
    requiresCourier():boolean;
}