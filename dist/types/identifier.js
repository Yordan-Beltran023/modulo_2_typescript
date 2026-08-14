export function describeIdentifier(id) {
    if (typeof id === "number") {
        return `El identificador es numérico: ${id}`;
    }
    return `El identificador es de texto: ${id}`;
}
