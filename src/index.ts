import type { Product } from "./models/product.js";
import type { Customer } from "./models/customer.js";

import {
  PaymentMethod,
  type Order,
  type OrderItem
} from "./models/order.js";

import type { ServiceResponse } from "./types/response.js";

import {
  describeIdentifier
} from "./types/identifier.js";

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

// ==============================
// PRODUCTOS
// ==============================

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

// ==============================
// RETO 1
// FILTRAR PRODUCTOS DISPONIBLES
// ==============================

const availableProducts = getAvailableProducts(products);

console.log(
  "Productos disponibles:",
  availableProducts
);

// ==============================
// RETO 2
// BUSCAR PRODUCTOS POR NOMBRE
// ==============================

const searchedProducts = searchProducts(
  products,
  "laptop"
);

console.log(
  "Resultado de búsqueda:",
  searchedProducts
);

// ==============================
// RETO 5
// RESPUESTA DE CATÁLOGO
// ==============================

const catalogResponse = getProductCatalog(products);

console.log(
  "Respuesta del catálogo:",
  catalogResponse
);

// ==============================
// RETO 6
// IDENTIFICADOR FLEXIBLE
// ==============================

const numericIdentifier = describeIdentifier(123);

const textIdentifier = describeIdentifier(
  "PROD-001"
);

console.log(
  numericIdentifier
);

console.log(
  textIdentifier
);

// ==============================
// CLIENTE
// ==============================

const customer: Customer = {
  id: 1,
  name: "Yordan Beltran",
  email: "hernandomendezlol@gmail.com"
};

// ==============================
// BUSCAR PRODUCTOS
// ==============================

const laptop = findProductById(products, 1);

const mouse = findProductById(products, 3);

if (!laptop || !mouse) {
  throw new Error(
    "No fue posible construir el pedido"
  );
}

// ==============================
// RETO 4
// EVITAR PEDIDO SIN STOCK
// ==============================

const items: OrderItem[] = [
  createOrderItem(laptop, 1),
  createOrderItem(mouse, 2)
];

// ==============================
// CREAR PEDIDO
// ==============================

const order: Order = {
  id: 1,
  customer,
  items,
  status: "pending",
  paymentMethod: PaymentMethod.CARD,
  total: calculateOrderTotal(items)
};

// ==============================
// RETO 3
// CAMBIAR ESTADO DEL PEDIDO
// ==============================

const paidOrder = updateOrderStatus(
  order,
  "paid"
);

console.log(
  "Pedido actualizado:",
  paidOrder
);

// ==============================
// GENERIC
// RESPUESTA DEL PEDIDO
// ==============================

const response: ServiceResponse<Order> = {
  success: true,
  message: "Pedido creado correctamente",
  data: order
};

console.dir(response, {
  depth: null
});

// ==============================
// ACTUALIZAR STOCK
// ==============================

const updatedLaptop = updateStock(
  laptop,
  1
);

console.log(
  "Stock laptop luego de vender 1 unidad:",
  updatedLaptop.stock
);