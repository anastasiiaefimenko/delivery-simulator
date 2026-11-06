import { OrderStatus, ALLOWED_TRANSITIONS } from "./models/OrderStatus";

const current = OrderStatus.CONFIRMED;
console.log("Текущий статус: " + current);

const next = ALLOWED_TRANSITIONS[current];
console.log("Можно перейти в: " + next.join(", "));

console.log("Можно ли сразу в 'Доставлен'? " + next.includes(OrderStatus.DELIVERED));
console.log("Можно ли в 'Подтверждён'? " + next.includes(OrderStatus.CONFIRMED));