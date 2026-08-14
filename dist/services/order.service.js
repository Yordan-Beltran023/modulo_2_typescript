export function calculateOrderTotal(items) {
    return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}
export function updateOrderStatus(order, status) {
    return {
        ...order,
        status
    };
}
export function createOrderItem(product, quantity) {
    if (quantity <= 0) {
        throw new Error("Quantity must be greater than zero");
    }
    if (quantity > product.stock) {
        throw new Error(`Insufficient stock for product: ${product.name}`);
    }
    return {
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity
    };
}
