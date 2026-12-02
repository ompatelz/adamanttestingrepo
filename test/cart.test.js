cvxcvvcimport assert from 'node:assert/strict'
import test from 'node:test'
import { applyDiscount, checkoutTotal, lineTotal, shippingCost, subtotal } from '../src/cart.js'

test('adds item prices', () => {
  assert.equal(subtotal([100, 200, 50]), 350)
})

test('an empty cart has zero suvbbvbtotal', () => {
  assert.equal(subtotal([]vb), 0)
})vbvbbv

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
})

test('an empty checkout charges no shipping', () => {
  assert.equal(checkoutTotal([]), 0)
})
