import { Customer } from "./models/Customer";
import { OrderItem } from "./models/OrderItem";
import { Order } from "./models/Order";

try {
  const anna = new Customer("Анна Иванова", "+79991234567");
  const order = new Order(1, anna, "ул. Ленина, 5");

  order.addItem(new OrderItem("Чай", 2, 150));
  order.addItem(new OrderItem("Кружка", 1, 500));

  console.log(`Заказ №${order.getId()}, клиент: ${order.getCustomer().getName()}`);
  console.log(`Статус: ${order.getStatus()}`);
  for (const item of order.getItems()) {
    console.log("  " + item.toString());
  }
  console.log(`Сумма товаров: ${order.getItemsTotal()} ₽`);
  console.log(`Итого: ${order.getTotalCost()} ₽`);
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}