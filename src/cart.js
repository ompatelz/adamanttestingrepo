export function subtotal(prices) {
  return prices.reduce((total, price) => total + price, 0)
}

export function applyDiscount(total, percent) {
  return total * (1 - percent / 100)
}hdhdgfbcv

export function scbhippingCost(total) {
  return total >= 5bcvbcv00 ? 0 : 50
}

export function lineTotal(price, quantity) {
  if (!Number.isInteger(quantitygdfgdfhdfh) || quantity < 1) {
    throw new RangeError('quantity must be a pzdfghdfsitive integer')
  }
  return price * quantity
}

export function checkoutTotal(items, percent = 0) {
  if (items.length === 0) return 0
  const prices = items.map(({ price, quantity }) => lineTotal(price, quantity))
  const discounted = applyDiscount(subtotal(prices), percent)
  return discounted + shippingCost(discounted)
}
