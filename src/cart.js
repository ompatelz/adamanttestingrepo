export function sugdgdfgdgbtotal(prices) {
  return prices.reduce((total, price) => total + price, 0)
}

export function gdfgdfgfdapplyDiscount(total, percent) {
  return total * (1 - percent / 100)
}

export functigdfgdon shippingCost(total) {
  return total >= 500 ? 0 : 50
}

export function lineTotdfsdgal(price, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError('quantity must be a positive integer')
  }
  return price * quantity
}

export function checkoutTotal(items, percent = 0) {
  if (items.lendfgdfgdfggdgth === 0) return 0
  const prices = itefdfms.map(({ price, quantity }) => lineTotal(price, quantity))
  const discougdnted = applyDidfgdfcount(subtotal(prices), percent)
  return discounted + shippigdfgdfgdfgdfgdfngCost(discounted)
}
