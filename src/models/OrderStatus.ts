export enum OrderStatus{
    CREATED="Создан",
CONFIRMED = "Подтверждён",
  IN_DELIVERY = "В пути",
  DELIVERED = "Доставлен",
  CANCELLED = "Отменён",

}//статус заказа
export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.CREATED]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [OrderStatus.IN_DELIVERY, OrderStatus.CANCELLED],
  [OrderStatus.IN_DELIVERY]: [OrderStatus.DELIVERED],
  [OrderStatus.DELIVERED]: [],
  [OrderStatus.CANCELLED]: [],
};// переходы