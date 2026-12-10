import test from 'node:test';
import assert from 'node:assert/strict';
import { solarToLunar } from './lunar';

test('mùng 1 Tết Ất Tỵ 2025 là 29/01/2025', () => {
  const l = solarToLunar(29, 1, 2025);
  assert.deepEqual([l.day, l.month, l.year, l.leap], [1, 1, 2025, false]);
});

test('mùng 1 Tết Bính Ngọ 2026 là 17/02/2026', () => {
  const l = solarToLunar(17, 2, 2026);
  assert.deepEqual([l.day, l.month, l.year, l.leap], [1, 1, 2026, false]);
});

test('rằm tháng 7 năm 2025 (Vu Lan) là 06/09/2025', () => {
  const l = solarToLunar(6, 9, 2025);
  assert.deepEqual([l.day, l.month, l.leap], [15, 7, false]);
});

import { upcomingEvents } from './buddhistCalendar';

test('sự kiện sắp tới: rằm tháng 7 năm 2025 được gọi là Lễ Vu Lan', () => {
  const ev = upcomingEvents(new Date(2025, 8, 1), 3);
  const vuLan = ev.find((e) => e.name === 'Lễ Vu Lan');
  assert.ok(vuLan);
  assert.equal(vuLan!.date.getDate(), 6);
  assert.equal(vuLan!.daysLeft, 5);
});
