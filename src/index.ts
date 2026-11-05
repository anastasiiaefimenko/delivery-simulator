import{Customer} from "./models/Customer";
try{
    const anna= new Customer (" анна иванова ", "8933456788");
     console.log("создан "+ anna.toString());
console.log("Создан клиент : "+ anna.getName());
 const bad = new Customer("", "+79991234567");
  console.log("Эта строка не выполнится");
  
} catch (error) {
  if (error instanceof Error) {
    console.log("Ошибка: " + error.message);
  }
}

