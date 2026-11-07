import { DeliveryMethod } from "./delivery/DeliveryMethod";
import { StandardDelivery } from "./delivery/StandardDelivery";
import { ExpressDelivery } from "./delivery/ExpressDelivery";
import { PickupDelivery } from "./delivery/PickupDelivery";

const methods: DeliveryMethod[] = [
  new StandardDelivery(),
  new ExpressDelivery(),
  new PickupDelivery(),
];

const itemsTotal = 800;

for (const method of methods) {
  const cost = method.calculateCost(itemsTotal);
  console.log(`${method.getName()}: ${cost} ₽, срок: ${method.getEstimatedTime()}, курьер нужен: ${method.requiresCourier()}`);
}
