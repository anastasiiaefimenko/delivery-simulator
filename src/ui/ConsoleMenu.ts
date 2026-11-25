
import * as readlineSync from "readline-sync";
import { OrderService } from "../services/OrderService";
import { Order } from "../models/Order";
import { Customer } from "../models/Customer";
import { OrderStatus } from "../models/OrderStatus";
//меню хранит сервис и через него выполняет все операции. Сервис передаётся через конструктор
export class ConsoleMenu {
  private service: OrderService;

  constructor(service: OrderService) {
    this.service = service;
  }
    // Задать вопрос и получить ответ строкой.
  private askText(question: string): string {
    return readlineSync.question(question).trim();
  }

  // Спрашивать, пока пользователь не введёт число. 
  private askNumber(question: string): number {
    while (true) {
      const text = this.askText(question);
      const value = Number(text);
      if (text !== "" && !isNaN(value)) {
        return value;
      }
      console.log("Нужно ввести число. Попробуйте ещё раз.");
    }
  }

  // Спрашивать, пока пользователь не введёт целое число. 
  private askInt(question: string): number {
    while (true) {
      const value = this.askNumber(question);
      if (Number.isInteger(value)) {
        return value;
      }
      console.log("Нужно ввести целое число. Попробуйте ещё раз.");
    }
  }
    /** Показать пункты меню. */
  private printMenu(): void {
    console.log("");
    console.log("===== Служба доставки =====");
    console.log("1. Создать заказ");
    console.log("2. Показать список заказов");
    console.log("3. Выбрать способ доставки");
    console.log("4. Назначить курьера");
    console.log("5. Изменить статус заказа");
    console.log("0. Выход");
  }

  /** Главный цикл программы. */
  run(): void {
    let running = true;

    while (running) {
      this.printMenu();
      const choice = this.askText("Выберите пункт: ");

      try {
               switch (choice) {
          case "1":
            this.createOrder();
            break;
          case "2":
            this.showOrders();
            break;
          case "3":
            this.chooseDelivery();
            break;
          case "4":
            this.assignCourier();
            break;
          case "5":
            this.changeStatus();
            break;
          case "0":
            running = false;
            break;
          default:
            console.log("Нет такого пункта. Введите число от 0 до 5.");
        }
      } catch (error) {
        if (error instanceof Error) {
          console.log("Ошибка: " + error.message);
        }
      }
    }

    console.log("Работа завершена. До свидания!");
  }
    // Подробная информация о заказе
  private printOrder(order: Order): void {
    console.log(`--- Заказ №${order.getId()} ---`);
    console.log(`Клиент: ${order.getCustomer().toString()}`);
    console.log(`Адрес: ${order.getAddress()}`);
    console.log(`Статус: ${order.getStatus()}`);

    console.log("Позиции:");
    const items = order.getItems();
    if (items.length === 0) {
      console.log("  (пока нет товаров)");
    }
    for (const item of items) {
      console.log("  " + item.toString());
    }
    console.log(`Сумма товаров: ${order.getItemsTotal()} ₽`);

    const method = order.getDeliveryMethod();
    if (method === null) {
      console.log("Доставка: не выбрана");
    } else {
      console.log(`Доставка: ${method.getName()}, ${order.getDeliveryCost()} ₽, срок: ${method.getEstimatedTime()}`);
      if (method.requiresCourier()) {
        const courier = order.getCourier();
        if (courier === null) {
          console.log("Курьер: не назначен");
        } else {
          console.log(`Курьер: ${courier.getName()}`);
        }
      }
    }

    console.log(`ИТОГО: ${order.getTotalCost()} ₽`);
  }
    //1 создать заказ и добавить в него товары из каталога.
    /** Пункт 1: оформить заказ по шагам. */
  private createOrder(): void {
    // Шаг 1. Данные клиента — каждое поле проверяется сразу
    let name = this.askText("Имя клиента: ");
    while (!Customer.isValidName(name)) {
      console.log("Имя не может быть пустым. Попробуйте ещё раз.");
      name = this.askText("Имя клиента: ");
    }

    let phone = this.askText("Телефон: ");
    while (!Customer.isValidPhone(phone)) {
      console.log("Телефон должен содержать не меньше 10 символов. Попробуйте ещё раз.");
      phone = this.askText("Телефон: ");
    }

    let address = this.askText("Адрес доставки: ");
    while (!Order.isValidAddress(address)) {
      console.log("Адрес не может быть пустым. Попробуйте ещё раз.");
      address = this.askText("Адрес доставки: ");
    }

    const order = this.service.createOrder(name, phone, address);
    console.log(`Заказ №${order.getId()} создан.`);

    // Шаг 2. Товары из каталога
    let more = true;
    while (more) {
      console.log("Каталог товаров:");
      const catalog = this.service.getCatalog();
      for (let i = 0; i < catalog.length; i++) {
        console.log(`${i + 1}. ${catalog[i].toString()}`);
      }

      const productNumber = this.askInt("Номер товара: ");
      const quantity = this.askInt("Количество: ");

      try {
        this.service.addItem(order.getId(), productNumber - 1, quantity);
        console.log("Товар добавлен.");
      } catch (error) {
        if (error instanceof Error) {
          console.log("Ошибка: " + error.message);
        }
      }

      const answer = this.askText("Добавить ещё товар? (да/нет): ");
      more = answer.toLowerCase() === "да";
    }

    // Шаг 3. Доставка
    this.selectDelivery(order);

    // Шаг 4. Курьер (автоматически, если нужен)
    this.autoAssignCourier(order);

    // Шаг 5. Подтверждение
    const confirm = this.askText("Подтвердить заказ? (д/н): ");
    if (confirm.toLowerCase() === "д") {
      this.service.changeStatus(order.getId(), OrderStatus.CONFIRMED);
      console.log("Заказ подтверждён.");
    }

    this.printOrder(order);
  }
    //2 показать все заказы кратко.
  private showOrders(): void {
    const orders = this.service.getAllOrders();
    if (orders.length === 0) {
      console.log("Заказов пока нет.");
      return;
    }
    console.log("--- Список заказов ---");
    for (const order of orders) {
      const method = order.getDeliveryMethod();
      let methodName = "доставка не выбрана";
      if (method !== null) {
        methodName = method.getName();
      }
      console.log(`№${order.getId()} | ${order.getCustomer().getName()} | ${order.getStatus()} | ${methodName} | итого ${order.getTotalCost()} ₽`);
    }
  }
    //3 выбрать способ доставки и показать стоимость и срок
   
  private chooseDelivery(): void {
    const orderId = this.askInt("Номер заказа: ");
    const order = this.service.getOrder(orderId);
    this.selectDelivery(order);
    this.autoAssignCourier(order);
    this.printOrder(order);
  }

  // назначить курьера существующему заказу. */
  private assignCourier(): void {
    const orderId = this.askInt("Номер заказа: ");
    const order = this.service.getOrder(orderId);
    this.autoAssignCourier(order);
  }
    //5 изменить статус заказа и показать его информацию.
  private changeStatus(): void {
    const orderId = this.askInt("Номер заказа: ");
    const order = this.service.getOrder(orderId);
    const next = order.getNextStatuses();

    console.log(`Текущий статус: ${order.getStatus()}`);
    if (next.length === 0) {
      console.log("Статус этого заказа больше изменить нельзя.");
      return;
    }

    console.log("Можно перевести в:");
    for (let i = 0; i < next.length; i++) {
      console.log(`${i + 1}. ${next[i]}`);
    }

    const number = this.askInt("Номер статуса: ");
    const newStatus = next[number - 1];
    if (newStatus === undefined) {
      console.log("Нет такого варианта.");
      return;
    }

    this.service.changeStatus(orderId, newStatus);
    console.log("Статус изменён.");
    this.printOrder(order);
  }
    //Показать способы доставки с ценами и дать выбрать один. 
  private selectDelivery(order: Order): void {
    const methods = this.service.getDeliveryMethods();

    console.log("Способы доставки:");
    for (let i = 0; i < methods.length; i++) {
      const cost = methods[i].calculateCost(order.getItemsTotal());
      console.log(`${i + 1}. ${methods[i].getName()} — ${cost} ₽, срок: ${methods[i].getEstimatedTime()}`);
    }

    let number = this.askInt("Номер способа: ");
    while (number < 1 || number > methods.length) {
      console.log(`Введите число от 1 до ${methods.length}.`);
      number = this.askInt("Номер способа: ");
    }

    this.service.setDeliveryMethod(order.getId(), number - 1);
    console.log(`Выбрано: ${methods[number - 1].getName()}`);
  }

  // Назначить курьера автоматически, если он нужен. 
  private autoAssignCourier(order: Order): void {
    const method = order.getDeliveryMethod();
    if (method === null) {
      console.log("Сначала выберите способ доставки (пункт 3).");
      return;
    }
    if (!method.requiresCourier()) {
      console.log(`Для способа "${method.getName()}" курьер не нужен.`);
      return;
    }
    const current = order.getCourier();
    if (current !== null) {
      console.log(`Курьер уже назначен: ${current.getName()}`);
      return;
    }
    const courier = this.service.assignFreeCourier(order.getId());
    console.log(`Назначен курьер: ${courier.getName()}`);
  }
  
}