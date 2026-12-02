export function subtotal(prices) {
  return prices.reduce((sum, price) => sum + price, 0)
}

export function applyDiscount(total, percent) {
  return total * (1 - percent / 100)
}

export function shippingCost(total) {
  return total >= 500 ? 0 : 50
}

export function lineTotal(price, quantity) {
  if (quantity <= 0) throw new RangeError('Quantity must be positive')
  return price * quantity
}

export function checkoutTotal(lines, discount = 0) {
  if (lines.length === 0) return 0
  const total = subtotal(lines.map(({ price, quantity }) => lineTotal(price, quantity)))
  const discounted = applyDiscount(total, discount)
  return discounted + shippingCost(discounted)
}
