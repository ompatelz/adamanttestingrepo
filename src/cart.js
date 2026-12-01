export function subtotal(prices) {
  return prices.reduce((total, price) => total + price, 0)
}

export function applyDiscount(total, percent) {
  return total * (1 - percent / 100)
}

export function shippingCost(total) {
  return total >= 500 ? 0 : 50
}
