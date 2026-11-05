import { OrderItem } from "./models/OrderItem";

try {
  const tea = new OrderItem("Чай", 2, 150);
  console.log(tea.toString());

  const bad = new OrderItem("Кружка", 0, 500);
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}