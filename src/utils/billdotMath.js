/* Pure integer-paise billing calculations for the Bill Dot interactive demo.
   Avoids floating-point rounding drift by keeping all monetary values in paise. */

export function addLineItem(items, product) {
  const existing = items.find((item) => item.id === product.id);
  if (existing) {
    return items.map((item) =>
      item.id === product.id ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [
    ...items,
    {
      id: product.id,
      name: product.name,
      pricePaise: product.pricePaise,
      qty: 1,
    },
  ];
}

export function updateLineQty(items, productId, delta) {
  return items
    .map((item) =>
      item.id === productId ? { ...item, qty: item.qty + delta } : item
    )
    .filter((item) => item.qty > 0);
}

export function removeLineItem(items, productId) {
  return items.filter((item) => item.id !== productId);
}

export function calculateInvoiceTotals(
  items,
  { discountPercent = 0, taxPercent = 5 } = {}
) {
  const clampedDiscount = Math.max(0, Math.min(100, Math.round(discountPercent)));
  const clampedTax = Math.max(0, Math.min(28, Math.round(taxPercent)));

  const subtotalPaise = items.reduce(
    (sum, item) => sum + Math.round(item.pricePaise) * Math.max(0, Math.round(item.qty)),
    0
  );

  const discountPaise = Math.round((subtotalPaise * clampedDiscount) / 100);
  const taxablePaise = Math.max(0, subtotalPaise - discountPaise);

  // Illustrative GST split evenly into CGST + SGST (remainder stays in CGST so sum is exact)
  const taxPaise = Math.round((taxablePaise * clampedTax) / 100);
  const sgstPaise = Math.floor(taxPaise / 2);
  const cgstPaise = taxPaise - sgstPaise;

  const totalPaise = taxablePaise + taxPaise;
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, Math.round(item.qty)), 0);

  return {
    itemCount,
    subtotalPaise,
    discountPercent: clampedDiscount,
    discountPaise,
    taxablePaise,
    taxPercent: clampedTax,
    cgstPaise,
    sgstPaise,
    taxPaise,
    totalPaise,
  };
}
