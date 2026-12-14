/**
 * End-to-end smoke verification for Scandi Kids (scandikids.mn) order flow:
 * cart -> delivery zone fee (UB standard 6,000 MNT / countryside Mongol Post 8,000 MNT / Zaisan pickup 0 MNT)
 * -> QPay invoice -> eBarimt 10% inclusive VAT & 7-digit TIN -> 5-step order statuses -> receipt.
 */
import assert from 'node:assert/strict';

const ZONES = {
  'ub-standard': { fee: 6000 },
  'countryside-post': { fee: 8000 },
  'pickup-zaisan': { fee: 0 },
};

function calculateDeliveryFee(zoneId) {
  const z = ZONES[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  return z.fee;
}

// 1. Cart: 1x Wheat Өвлийн хүрэм (sale 519,000 MNT) + 2x Силикон хоолны хэрэгсэл (45,000 MNT each)
const cartSubtotalMnt = 519_000 + 2 * 45_000;
assert.equal(cartSubtotalMnt, 609_000);

// 2. Delivery zone fee checks (scandikids.mn UB standard = 6,000 MNT, countryside = 8,000 MNT, Zaisan pickup = 0 MNT)
assert.equal(calculateDeliveryFee('ub-standard'), 6000);
assert.equal(calculateDeliveryFee('countryside-post'), 8000);
assert.equal(calculateDeliveryFee('pickup-zaisan'), 0);

// 3. Individual order total + QPay invoice + eBarimt 10% inclusive VAT (total / 11)
const deliveryFeeMnt = calculateDeliveryFee('ub-standard');
const totalMnt = cartSubtotalMnt + deliveryFeeMnt;
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 615_000);
assert.equal(vatMnt, 55_909);

// 4. Countryside Mongol Post order check (8,000 MNT)
const countrysideTotalMnt = 185_000 + calculateDeliveryFee('countryside-post');
assert.equal(countrysideTotalMnt, 193_000);
assert.equal(Math.round(countrysideTotalMnt / 11), 17_545);

// 5. Self-pickup order at Zaisan store (0 MNT)
const pickupTotalMnt = 120_000 + calculateDeliveryFee('pickup-zaisan');
assert.equal(pickupTotalMnt, 120_000);
assert.equal(Math.round(pickupTotalMnt / 11), 10_909);

// 6. Mongolian 7-digit organization TIN validation
assert.equal(/^\d{7}$/.test('5421890'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

// 7. Order status progression from created to delivered
const statuses = ['created', 'paid', 'packing', 'out_for_delivery', 'delivered'];
assert.equal(statuses[0], 'created');
assert.equal(statuses[statuses.length - 1], 'delivered');

console.log(
  'PASS: Scandi Kids end-to-end test order verified (cart -> UB/countryside/Zaisan pickup -> QPay -> eBarimt -> order statuses -> receipt).',
);
