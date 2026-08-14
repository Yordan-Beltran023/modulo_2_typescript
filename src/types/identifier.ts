export type Identifier = number | string;

export function describeIdentifier(
  id: Identifier
): string {
  if (typeof id === "number") {
    return `El identificador es numérico: ${id}`;
  }

  return `El identificador es de texto: ${id}`;
}