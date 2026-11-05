import { Courier } from "./models/Courier";

try {
  const ivan = new Courier(1, "Иван Петров");
  console.log(ivan.toString());

  ivan.takeOrder();
  console.log(ivan.toString());
  ivan.release();
  console.log(ivan.toString());

  ivan.takeOrder(); 
  console.log(ivan.toString());
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}