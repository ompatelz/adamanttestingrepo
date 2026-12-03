import assert from 'node:assert/strict'
import test from 'node:test'
import { applyDiscount, applyTax, checkoutTotal, lineTotal, shippingCost, subtotal } from '../src/cart.js'

test('adds item prices', () => {
  assert.equal(subtotal([100, 200, 50]), 350)
})

test('an empty cart has zero subtotal', () => {
  assert.equal(subtotal([]), 0)
})

test('applies a percentage discount', () => {
  assert.equal(applyDiscount(200, 10), 180)
})

test('a zero discount preserves the total', () => {
  assert.equal(applyDiscount(200, 0), 200)
})

test('shipping is free at the threshold', () => {
  assert.equal(shippingCost(500), 0)
})

test('shipping costs 50 below the threshold', () => {
  assert.equal(shippingCost(499), 50)
})

test('shipping is free above the threshold', () => {
  assert.equal(shippingCost(600), 0)
})

test('multiplies an item price by its quantity', () => {
  assert.equal(lineTotal(25, 4), 100)
})

test('rejects a non-positive quantity', () => {
  assert.throws(() => lineTotal(25, 0), RangeError)
})

test('checkout totals lines, discount, and shipping', () => {
  assert.equal(checkoutTotal([{ price: 100, quantity: 2 }]), 250)
})

test('checkout applies the discount before shipping', () => {
  assert.equal(checkoutTotal([{ price: 100, quantity: 5 }], 20), 450)
  assert.equal(checkoutTotal([{ price: 2500, quantity: 1 }], 80), 500)
})

test('an empty checkout charges no shipping', () => {
  assert.equal(checkoutTotal([]), 0)
})

test('applies tax to a total', () => {
  assert.equal(applyTax(200, 0.1), 220)
})

test('a zero tax rate preserves the total', () => {
  assert.equal(applyTax(200), 200)
})

test('rejects an out-of-range tax rate', () => {
  assert.throws(() => applyTax(200, 1.5), RangeError)
  assert.throws(() => applyTax(200, NaN), RangeError)
  assert.throws(() => applyTax(200, '0.1'), RangeError)
})

test('checkout applies tax after discount and shipping', () => {
  assert.equal(checkoutTotal([{ price: 100, quantity: 5 }], 20, 0.1), 495)
})

test('rejects invalid prices and quantities', () => {
  for (const price of [-1, NaN, Infinity, '100']) {
    assert.throws(() => subtotal([price]), RangeError)
    assert.throws(() => checkoutTotal([{ price, quantity: 1 }]), RangeError)
  }
  for (const quantity of [NaN, Infinity, '2']) {
    assert.throws(() => checkoutTotal([{ price: 100, quantity }]), RangeError)
  }
  assert.throws(() => checkoutTotal({ length: 0 }), TypeError)
})

test('rejects cart discounts outside the numeric percentage range', () => {
  for (const discount of [-1, 101, NaN, Infinity, '20']) {
    assert.throws(() => checkoutTotal([{ price: 100, quantity: 1 }], discount), RangeError)
  }
})

test('rejects overflow when calculating cart totals', () => {
  assert.throws(() => lineTotal(Number.MAX_VALUE, 2), RangeError)
  assert.throws(() => subtotal([Number.MAX_VALUE, Number.MAX_VALUE]), RangeError)
  assert.throws(() => checkoutTotal([{ price: Number.MAX_VALUE, quantity: 1 }], 0, 1), RangeError)
})
