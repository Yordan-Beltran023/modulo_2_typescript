import type {
  Order,
  OrderItem,
  OrderStatus
} from "../models/order.js";

export function calculateOrderTotal(
  items: OrderItem[]
): number {
  return items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
}

export function updateOrderStatus(
  order: Order,
  status: OrderStatus
): Order {
  return {
    ...order,
    status
  };
}