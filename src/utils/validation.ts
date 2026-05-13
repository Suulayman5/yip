export function isRequired(value: string) {
  return value.trim().length > 0;
}

export function isPrice(value: string) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) && numberValue >= 0;
}
