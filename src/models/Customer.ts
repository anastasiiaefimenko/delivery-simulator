export class Customer{
    private name: string;
    private phone: string;
constructor(name:string, phone:string){
    if (name.trim()=== ""){
    throw new Error("имя клиента не может быть пустым");
}
if(phone.trim().length<10){
    throw new Error("Телефон должен сожержать не менее 10 символов")
}
this.name=name.trim();// чтобы положить переданное в ячейку памяти клсса
this.phone=phone.trim();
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