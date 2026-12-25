import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from './data';
import {
  EMPTY_FILTERS,
  buildEmailHref,
  buildTelHref,
  buildWhatsAppHref,
  countActiveFilters,
  filterProjects,
  formatContactInquiry,
  formatCounterValue,
  formatResultCount,
  matchPageRoute,
  parseHashRoute,
  toggleFilterValue,
  validateContactForm,
} from './studio';

test('filterProjects returns all 6 projects with empty filters', () => {
  const result = filterProjects(PROJECTS, EMPTY_FILTERS);
  assert.equal(result.length, 6);
});

test('filterProjects filters by style, budget, and room type combinations', () => {
  const warmMinimal = filterProjects(PROJECTS, {
    ...EMPTY_FILTERS,
    styles: ['Warm minimal'],
  });
  assert.equal(warmMinimal.length, 2);

  const emptyCombo = filterProjects(PROJECTS, {
    roomTypes: [],
    styles: ['Modern Indian'],
    budgets: ['Above ₹15 lakh'],
  });
  assert.equal(emptyCombo.length, 0);

  const multiStyle = filterProjects(PROJECTS, {
    roomTypes: ['Kitchen', 'Study'],
    styles: ['Contemporary', 'Modern Indian'],
    budgets: [],
  });
  assert.equal(multiStyle.length, 2);
});

test('toggleFilterValue and countActiveFilters update cleanly', () => {
  const added = toggleFilterValue([], 'Warm minimal');
  assert.deepEqual(added, ['Warm minimal']);
  const removed = toggleFilterValue(added, 'Warm minimal');
  assert.deepEqual(removed, []);

  const count = countActiveFilters({
    roomTypes: ['Living room'],
    styles: ['Warm minimal', 'Contemporary'],
    budgets: ['Under ₹8 lakh'],
  });
  assert.equal(count, 4);
});

test('formatResultCount reflects active filter states', () => {
  assert.equal(formatResultCount(6, 6, 0), 'Showing 6 projects');
  assert.equal(formatResultCount(1, 6, 1), 'Showing 1 of 6 projects');
  assert.equal(formatResultCount(2, 6, 2), 'Showing 2 of 6 projects');
  assert.equal(formatResultCount(0, 6, 2), '0 matching projects');
});

test('contact URL builders encode values cleanly', () => {
  assert.equal(buildTelHref('+91XXXXXXXXXX'), 'tel:+91XXXXXXXXXX');

  const wa = buildWhatsAppHref('+91XXXXXXXXXX', 'Hello & welcome!');
  assert.equal(wa, 'https://wa.me/91XXXXXXXXXX?text=Hello%20%26%20welcome!');

  const mail = buildEmailHref('hello@example.com', 'Project enquiry', 'Name: A & B\nRoom: Kitchen');
  assert.equal(
    mail,
    'mailto:hello@example.com?subject=Project%20enquiry&body=Name%3A%20A%20%26%20B%0ARoom%3A%20Kitchen',
  );
});

test('validateContactForm rejects invalid inputs and accepts valid details', () => {
  const emptyErrors = validateContactForm({
    name: '',
    phone: '',
    roomType: '',
    budget: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.roomType);
  assert.ok(emptyErrors.budget);
  assert.ok(emptyErrors.message);

  const shortPhoneErrors = validateContactForm({
    name: 'Aarav',
    phone: '123',
    roomType: 'Living room',
    budget: '₹8–15 lakh',
    message: 'Looking for a calm living room design.',
  });
  assert.ok(shortPhoneErrors.phone);
  assert.equal(shortPhoneErrors.name, undefined);

  const validErrors = validateContactForm({
    name: 'Aarav Nair',
    phone: '+91 98765 43210',
    roomType: 'Living room',
    budget: '₹8–15 lakh',
    message: 'We are renovating a 3BHK living area next month.',
  });
  assert.deepEqual(validErrors, {});
});

test('formatContactInquiry includes all submitted form fields', () => {
  const text = formatContactInquiry({
    name: 'Meera Rao',
    phone: '+91 90000 11111',
    roomType: 'Kitchen',
    budget: 'Above ₹15 lakh',
    message: 'Interested in stone and teak cabinetry.',
  });
  assert.match(text, /Meera Rao/);
  assert.match(text, /\+91 90000 11111/);
  assert.match(text, /Kitchen/);
  assert.match(text, /Above ₹15 lakh/);
  assert.match(text, /Interested in stone and teak cabinetry\./);
});

test('formatCounterValue eases cleanly between 0 and target', () => {
  assert.equal(formatCounterValue(120, 0, '+'), '0+');
  assert.equal(formatCounterValue(120, 1, '+'), '120+');
  assert.equal(formatCounterValue(95, 1.5, '%'), '95%');
  assert.equal(formatCounterValue(30, -0.2, '+'), '0+');
});

test('parseHashRoute and matchPageRoute parse nested project routes and query params', () => {
  const home = parseHashRoute('');
  assert.equal(home.pathname, '/');
  assert.deepEqual(matchPageRoute(home.pathname), { page: 'home' });

  const detail = parseHashRoute('#/projects/linden-living-room');
  assert.deepEqual(matchPageRoute(detail.pathname), {
    page: 'project-detail',
    slug: 'linden-living-room',
  });

  const contact = parseHashRoute('#/contact?room=Kitchen&budget=Above%20%E2%82%B915%20lakh');
  assert.equal(contact.pathname, '/contact');
  assert.equal(contact.params.room, 'Kitchen');
  assert.equal(contact.params.budget, 'Above ₹15 lakh');

  assert.deepEqual(matchPageRoute('/unknown/path'), { page: 'not-found' });
});
