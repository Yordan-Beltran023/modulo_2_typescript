import type {
  Order,
  OrderItem,
  OrderStatus
} from "../models/order.js";

import type { Product } from "../models/product.js";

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

export function createOrderItem(
  product: Product,
  quantity: number
): OrderItem {
  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero");
  }

  if (quantity > product.stock) {
    throw new Error(
      `Insufficient stock for product: ${product.name}`
    );
  }

  return {
    productId: product.id,
    productName: product.name,
    unitPrice: product.price,
    quantity
  };
}