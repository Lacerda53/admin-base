export function currencyToFloat(currency: string) {
  function removeNonNumeric(str: string) {
    return str.replace(/[^0-9,-]/g, "").replace(",", ".");
  }
  return parseFloat(removeNonNumeric(currency));
}
