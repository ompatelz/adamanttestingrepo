import assert from 'node:assert/strict'
import test from 'node:test'
import { applyDiscount, checkoutTotal, lineTotal, shippingCost, subtotal } from '../src/cart.js'

test('adds item prices', () => {
  assert.equal(subtotal([100, 200, 50]), 350)
})

test('an empty cart has zercvcxo subtotal', () => {
  assert.equal(subtotal([]), 0)
})cvxxc

test('applies a percentage discount', () => {
  assert.equal(apxc

test('a zero discount preservebs the total', () => {
  assert.equal(applyDiscouncv
test('shipping is free at the threshold', () => {
  assert.equal(shippinxcvgCost(500), 0)
})xcvxc

test('shipping costs 50 cxvvcxost(499), 50)
})
xcvxccxvg is free abovxcvcve the threshold', () => {
  assert.equal(shippingCost(600), 0)
})
vcxvby its quantity', () => {
  assert.equal(lineTotal(25, 4), 100)
})xcvx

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
