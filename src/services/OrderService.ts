import { Order } from "../models/Order";
import { Customer } from "../models/Customer";
import { Courier } from "../models/Courier";
import { Product } from "../models/Product";
import { OrderItem } from "../models/OrderItem";
import { OrderStatus } from "../models/OrderStatus";
import { DeliveryMethod } from "../delivery/DeliveryMethod";
import { StandardDelivery } from "../delivery/StandardDelivery";
import { ExpressDelivery } from "../delivery/ExpressDelivery";
import { PickupDelivery } from "../delivery/PickupDelivery";

// Сервис управления заказами. Хранит заказы, курьеров и каталог товаров. 
 
export class OrderService {
  private orders: Order[] = [];
  private nextOrderId: number = 1;

  private couriers: Courier[] = [
    new Courier(1, "Иван Петров"),
    new Courier(2, "Ольга Смирнова"),
    new Courier(3, "Алексей Козлов"),
  ];

  private catalog: Product[] = [
    new Product("Чай", 150),
    new Product("Кружка", 500),
    new Product("Печенье", 120),
    new Product("Кофе", 400),
  ];

  private deliveryMethods: DeliveryMethod[] = [
    new StandardDelivery(),
    new ExpressDelivery(),
    new PickupDelivery(),
  ];
  //Создать заказ и вернуть его.
  createOrder(customerName: string, phone: string, address: string): Order {
    const customer = new Customer(customerName, phone);
    const order = new Order(this.nextOrderId, customer, address);
    this.orders.push(order);
    this.nextOrderId++;
    return order;
  }
    // Найти заказ по номеру. Если нет — ошибка.
  getOrder(orderId: number): Order {
    for (const order of this.orders) {
      if (order.getId() === orderId) {
        return order;
      }
    }
    throw new Error(`Заказ №${orderId} не найден`);
  }  
  assignCourier(orderId: number, courierId: number): void {
    let foundCourier: Courier | null = null;
    for (const courier of this.couriers) {
      if (courier.getId() === courierId) {
        foundCourier = courier;
      }
    }
    if (foundCourier === null) {
      throw new Error(`Курьер №${courierId} не найден`);
    }
    this.getOrder(orderId).assignCourier(foundCourier);
  }
    getFreeCouriers(): Courier[] {
    const free: Courier[] = [];
    for (const courier of this.couriers) {
      if (!courier.isBusy()) {
        free.push(courier);
      }
    }
    return free;
  }//методы для работы 
    ///Все заказы 
  getAllOrders(): Order[] {
    return [...this.orders];
  }

  // Каталог товаров 
  getCatalog(): Product[] {
    return [...this.catalog];
  }

  /// Добавить в заказ товар из каталога, productIndex номер товара с нуля.
  addItem(orderId: number, productIndex: number, quantity: number): void {
    const product = this.catalog[productIndex];
    if (product === undefined) {
      throw new Error("Такого товара нет в каталоге");
    }
    const order = this.getOrder(orderId);
    order.addItem(new OrderItem(product.getName(), quantity, product.getPrice()));
  }

  // Способы доставки /
  getDeliveryMethods(): DeliveryMethod[] {
    return [...this.deliveryMethods];
  }

  /// methodIndex — номер способа доставки с нуля. 
  setDeliveryMethod(orderId: number, methodIndex: number): void {
    const method = this.deliveryMethods[methodIndex];
    if (method === undefined) {
      throw new Error("Такого способа доставки нет");
    }
    this.getOrder(orderId).setDeliveryMethod(method);
  }

  //Сменить статус заказа
  changeStatus(orderId: number, newStatus: OrderStatus): void {
    this.getOrder(orderId).changeStatus(newStatus);
  }
}