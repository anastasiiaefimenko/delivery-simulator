import { Customer } from "./models/Customer";
import { Courier } from "./models/Courier";
import { OrderItem } from "./models/OrderItem";
import { Order } from "./models/Order";
import { OrderStatus } from "./models/OrderStatus";
import { ExpressDelivery } from "./delivery/ExpressDelivery";

try {
  const anna = new Customer("Анна Иванова", "+79991234567");
  const ivan = new Courier(1, "Иван Петров");
  const order = new Order(1, anna, "ул. Ленина, 5");

  order.addItem(new OrderItem("Чай", 2, 150));
  order.addItem(new OrderItem("Кружка", 1, 500));

  order.setDeliveryMethod(new ExpressDelivery());
  console.log(`Доставка: ${order.getDeliveryCost()} ₽, итого: ${order.getTotalCost()} ₽`);

  order.assignCourier(ivan);
  console.log("Курьер: " + ivan.toString());

  order.changeStatus(OrderStatus.CONFIRMED);
  order.changeStatus(OrderStatus.IN_DELIVERY);
  order.changeStatus(OrderStatus.DELIVERED);
  console.log("Статус: " + order.getStatus());
  console.log("Курьер после доставки: " + ivan.toString());

  order.changeStatus(OrderStatus.CREATED); // недопустимый переход
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}
