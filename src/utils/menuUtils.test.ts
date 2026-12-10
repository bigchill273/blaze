import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/blazeMenu';
import {
  buildPathForPage,
  filterMenuItems,
  formatBirr,
  getHomeSpecials,
  getVariantPrice,
  resolvePageFromPath,
  validateVisitInquiry,
} from './menuUtils';

test('formatBirr formats Ethiopian Birr cleanly', () => {
  assert.equal(formatBirr(550), 'Birr 550.00');
  assert.equal(formatBirr(1500), 'Birr 1,500.00');
});

test('getHomeSpecials returns 6 curated signature items with distinct imagery', () => {
  const specials = getHomeSpecials(MENU_ITEMS);
  assert.equal(specials.length, 6);
  assert.equal(specials[0].id, 'blaze-special-combo');
  assert.ok(specials.some((item) => item.id === 'torta-cake'));
  const distinctImages = new Set(specials.map((item) => item.imageKey));
  assert.equal(distinctImages.size, 6);
});

test('getVariantPrice calculates base plus variant delta safely', () => {
  const torta = MENU_ITEMS.find((i) => i.id === 'torta-cake');
  assert.ok(torta);
  assert.equal(getVariantPrice(torta, '1kg'), 800);
  assert.equal(getVariantPrice(torta, '2kg'), 1500);
});

test('filterMenuItems supports category, fasting, bilingual Amharic query, and sorting', () => {
  const amharicSearch = filterMenuItems(MENU_ITEMS, {
    category: 'all',
    query: 'ሽሮ',
    fastingOnly: false,
    sort: 'featured',
  });
  assert.ok(amharicSearch.some((i) => i.id === 'blaze-special-shiro'));
  assert.ok(amharicSearch.some((i) => i.id === 'fasting-shiro'));

  const fastingPriceAsc = filterMenuItems(MENU_ITEMS, {
    category: 'all',
    query: '',
    fastingOnly: true,
    sort: 'price-asc',
  });
  assert.ok(fastingPriceAsc.length >= 5);
  assert.ok(fastingPriceAsc.every((i) => i.isFasting === true));
  for (let i = 1; i < fastingPriceAsc.length; i += 1) {
    assert.ok(fastingPriceAsc[i].basePrice >= fastingPriceAsc[i - 1].basePrice);
  }
});

test('validateVisitInquiry validates required fields cleanly', () => {
  const invalid = validateVisitInquiry({
    guestName: 'A',
    phone: '1234',
    partySize: '0',
    preferredTime: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.guestName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.partySize);
  assert.ok(invalid.errors.message);

  const valid = validateVisitInquiry({
    guestName: 'Selamawit Tadesse',
    phone: '+251 933 232 425',
    partySize: '8',
    preferredTime: 'Friday 7:00 PM',
    message: 'Looking to reserve a lounge table near the window.',
  });
  assert.equal(valid.valid, true);
});

test('route helpers resolve and build paths with custom base URLs', () => {
  assert.equal(resolvePageFromPath('/', '/'), 'home');
  assert.equal(resolvePageFromPath('/menu', '/'), 'menu');
  assert.equal(resolvePageFromPath('/FUTURE_FS_03/menu', '/FUTURE_FS_03/'), 'menu');
  assert.equal(resolvePageFromPath('/FUTURE_FS_03/', '/FUTURE_FS_03/'), 'home');

  assert.equal(buildPathForPage('home', '/'), '/');
  assert.equal(buildPathForPage('menu', '/'), '/menu');
  assert.equal(buildPathForPage('menu', '/FUTURE_FS_03/'), '/FUTURE_FS_03/menu');
});
