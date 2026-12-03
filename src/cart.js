function validateAmount(amount, name) {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`${name} must be a finite non-negative number`)
  }
  return amount
}

export function subtotal(prices) {
  const total = prices.reduce((sum, price) => sum + validateAmount(price, 'Price'), 0)
  return validateAmount(total, 'Subtotal')
}

export function applyDiscount(total, percent) {
  validateAmount(total, 'Total')
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
    throw new RangeError('discount must be between 0 and 100')
  }
  return total * ((100 - percent) / 100)
}

export function shippingCost(total) {
  validateAmount(total, 'Total')
  return total >= 500 ? 0 : 50
}

export function lineTotal(price, quantity) {
  validateAmount(price, 'Price')
  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw new RangeError('Quantity must be a finite positive number')
  }
  return validateAmount(price * quantity, 'Line total')
}

export function applyTax(total, rate = 0) {
  validateAmount(total, 'Total')
  if (!Number.isFinite(rate) || rate < 0 || rate > 1) {
    throw new RangeError('tax rate must be between 0 and 1')
  }
  return validateAmount(total + total * rate, 'Taxed total')
}

export function checkoutTotal(lines, discount = 0, taxRate = 0) {
  if (!Array.isArray(lines)) throw new TypeError('Cart lines must be an array')
  if (lines.length === 0) return 0
  const total = subtotal(lines.map(({ price, quantity, discountPercent = 0, discountAmount = 0 }) => {
    if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
      throw new RangeError('line discount must be between 0 and 100')
    }
    const discountedLine = applyDiscount(lineTotal(price, quantity), discountPercent)
    if (discountAmount === 0) return discountedLine
    if (!Number.isFinite(discountAmount) || discountAmount < 0) {
      throw new RangeError('line discount amount must be a finite non-negative number')
    }
    return Math.max(0, discountedLine - discountAmount)
  }))
  const discounted = applyDiscount(total, discount)
  return applyTax(discounted + shippingCost(discounted), taxRate)
}
