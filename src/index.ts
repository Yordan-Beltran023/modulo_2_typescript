import type { Product } from "./models/product.js";
import type { Customer } from "./models/customer.js";

import {
  PaymentMethod,
  type Order,
  type OrderItem
} from "./models/order.js";

import type { ServiceResponse } from "./types/response.js";

import {
  findProductById,
  updateStock,
  getAvailableProducts,
  searchProducts,
  getProductCatalog
} from "./services/product.service.js";

import {
  calculateOrderTotal,
  updateOrderStatus,
  createOrderItem
} from "./services/order.service.js";

const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    description: "Equipo portátil de 16 GB de RAM",
    price: 2800000,
    stock: 5,
    available: true
  },
  {
    id: 2,
    name: "Monitor",
    price: 850000,
    stock: 8,
    available: true
  },
  {
    id: 3,
    name: "Mouse",
    description: "Mouse inalámbrico",
    price: 80000,
    stock: 20,
    available: true
  }
];

// Reto 1

const availableProducts = getAvailableProducts(products);

console.log(
  "Productos disponibles:",
  availableProducts
);

// Reto 2

const searchedProducts = searchProducts(
  products,
  "laptop"
);

console.log(
  "Resultado de búsqueda:",
  searchedProducts
);

// Reto 5

const catalogResponse = getProductCatalog(products);

console.log(
  "Respuesta del catálogo:",
  catalogResponse
);

// Cliente

const customer: Customer = {
  id: 1,
  name: "Carlos Martínez",
  email: "carlos@example.com"
};

// Buscar productos

const laptop = findProductById(products, 1);
const mouse = findProductById(products, 3);

if (!laptop || !mouse) {
  throw new Error(
    "No fue posible construir el pedido"
  );
}

// Reto 4

const items: OrderItem[] = [
  createOrderItem(laptop, 1),
  createOrderItem(mouse, 2)
];

// Crear pedido

const order: Order = {
  id: 1,
  customer,
  items,
  status: "pending",
  paymentMethod: PaymentMethod.CARD,
  total: calculateOrderTotal(items)
};

// Reto 3

const paidOrder = updateOrderStatus(
  order,
  "paid"
);

console.log(
  "Pedido actualizado:",
  paidOrder
);

// Respuesta genérica del pedido

const response: ServiceResponse<Order> = {
  success: true,
  message: "Pedido creado correctamente",
  data: order
};

console.dir(response, {
  depth: null
});

console.log(
  "Stock laptop luego de vender 1 unidad:",
  updateStock(laptop, 1).stock
);