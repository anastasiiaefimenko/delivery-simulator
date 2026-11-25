export class Customer{
    private name: string;
    private phone: string;
     
  static isValidName(name: string): boolean {
    return name.trim() !== "";
  }
  static isValidPhone(phone: string): boolean {
    return phone.trim().length >= 10;
  }
constructor(name: string, phone: string) {
    if (!Customer.isValidName(name)) {
      throw new Error("Имя клиента не может быть пустым");
    }
    if (!Customer.isValidPhone(phone)) {
      throw new Error("Телефон должен содержать не меньше 10 символов");
    }
    this.name = name.trim();
    this.phone = phone.trim();
  }
getName(): string{
    return this.name;
}
getPhone():string {
    return this.phone;
}
toString(): string {
return this.name+" "+ this.phone+" " ;
}
}
//данные клиента