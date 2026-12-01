export function subtotal(prices) {
  return prices.reduce((total, price) => total + price, 0)
}

export function applyDiscount(total, percent) {
  return total * (1 - percent / 100)
}

export function shippingCost(total) {
  return total >= 500 ? 0 : 50
}

export function lineTotal(price, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError('quantity must be a positive integer')
  }
  return price * quantity
}

export function checkoutTotal(items, percent = 0) {
  if (items.length === 0) return 0
  const prices = items.map(({ price, quantity }) => lineTotal(price, quantity))
  const discounted = applyDiscount(subtotal(prices), percent)
  return discounted + shippingCost(discounted)
}
