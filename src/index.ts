import { OrderService } from "./services/OrderService";
import { OrderStatus } from "./models/OrderStatus";

try {
  const service = new OrderService();

  console.log("Каталог:");
  service.getCatalog().forEach((product, i) => {
    console.log(`${i + 1}. ${product.toString()}`);
  });

  const order = service.createOrder("Анна Иванова", "+79991234567", "ул. Ленина, 5");
  service.addItem(order.getId(), 0, 2); // Чай, 2 шт.
  service.addItem(order.getId(), 1, 1); // Кружка, 1 шт.
  service.setDeliveryMethod(order.getId(), 0); // стандартная

  console.log("Свободные курьеры: " + service.getFreeCouriers().length);
  service.assignCourier(order.getId(), 2);
  console.log("Свободные курьеры: " + service.getFreeCouriers().length);

  service.changeStatus(order.getId(), OrderStatus.CONFIRMED);

  for (const o of service.getAllOrders()) {
    console.log(`№${o.getId()} | ${o.getCustomer().getName()} | ${o.getStatus()} | итого ${o.getTotalCost()} ₽`);
  }

  service.getOrder(99); // такого заказа нет
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}