import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fridays, hourly } from '../public/tools.js';

const jo = { current: 3400, reduced: 2800, freed: 32, net: 50, perGig: 1.5 };
const tote = { price: 500, costs: 260, work: 15, hidden: 15 };

test('four-day-week example subtracts every gig from the time off', () => {
  assert.deepEqual(fridays(jo), { gap: 600, jobs: 12, earnings: 600, booked: 18, balance: 14 });
});

test('fractional cents of floating-point noise never create an extra gig', () => {
  assert.equal(fridays({ ...jo, current: 2800.30, net: 0.1 }).jobs, 3);
});

test('partial gigs round up and lost time stays negative', () => {
  assert.deepEqual(fridays({ ...jo, net: 95, perGig: 5 }),
    { gap: 600, jobs: 7, earnings: 665, booked: 35, balance: -3 });
});

test('equal or improved take-home pay needs no side work', () => {
  for (const reduced of [3400, 3500]) {
    assert.deepEqual(fridays({ ...jo, reduced }),
      { gap: 0, jobs: 0, earnings: 0, booked: 0, balance: 32 });
  }
});

test('hourly example matches both quoted rates', () => {
  assert.deepEqual(hourly(tote), { total: 30, profit: 240, rate: 8 });
  assert.equal(hourly({ ...tote, hidden: 10 }).rate, 9.6);
});

test('hourly math includes losses, breakeven and fractional inputs', () => {
  assert.equal(hourly({ ...tote, price: 260 }).rate, 0);
  assert.deepEqual(hourly({ price: 10.25, costs: 12.5, work: 1.25, hidden: 0.25 }),
    { total: 1.5, profit: -2.25, rate: -1.5 });
});
