import assert from 'node:assert/strict'
import test from 'node:test'
import { applyDiscount, shippingCost, subtotal } from '../src/cart.js'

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
