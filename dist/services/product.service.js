export function findProductById(products, id) {
    return products.find((product) => product.id === id);
}
export function updateStock(product, quantity) {
    if (quantity <= 0) {
        throw new Error("Quantity must be greater than zero");
    }
    if (quantity > product.stock) {
        throw new Error("Insufficient stock");
    }
    const newStock = product.stock - quantity;
    return {
        ...product,
        stock: newStock,
        available: newStock > 0
    };
}
