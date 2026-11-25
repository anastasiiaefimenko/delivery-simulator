import { OrderService } from "./services/OrderService";
import { ConsoleMenu } from "./ui/ConsoleMenu";

/**
 * Точка входа: собираем программу из частей и запускаем меню.
 */
function main(): void {
  const service = new OrderService();
  const menu = new ConsoleMenu(service);
  menu.run();
}

main();