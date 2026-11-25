// Товар из каталога магазина: название и цена за штуку.
 
export class Product {
  private readonly name: string;
  private readonly price: number;

  constructor(name: string, price: number) {
    if (name.trim() === "") {
      throw new Error("Название товара не может быть пустым");
    }
    if (isNaN(price) || price <= 0) {// проверка на число
      throw new Error("Цена товара должна быть больше нуля");
    }
    this.name = name.trim();
    this.price = price;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }

  toString(): string {
    return `${this.name} — ${this.price} ₽`;
  }
}