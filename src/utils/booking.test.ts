import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createBookingConfirmation,
  generateReferenceId,
  hasValidationErrors,
  isValidContact,
  nextInspectionIndex,
  validateBookingForm,
} from './booking';

test('isValidContact accepts valid email addresses and 10+ digit phones', () => {
  assert.equal(isValidContact('driver@example.com'), true);
  assert.equal(isValidContact('303-555-0199'), true);
  assert.equal(isValidContact('+1 (303) 555-0148'), true);
  assert.equal(isValidContact('3035550199'), true);
});

test('isValidContact rejects malformed emails and short numbers', () => {
  assert.equal(isValidContact(''), false);
  assert.equal(isValidContact('not-an-email'), false);
  assert.equal(isValidContact('foo@bar'), false);
  assert.equal(isValidContact('555-123'), false);
});

test('validateBookingForm catches missing required fields without fallback values', () => {
  const errors = validateBookingForm({
    fullName: '',
    contact: '',
    vehicle: '',
    service: '',
    preferredDay: '',
    notes: '',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.contact);
  assert.ok(errors.vehicle);
  assert.ok(errors.service);
  assert.ok(errors.preferredDay);
});

test('validateBookingForm passes complete realistic request', () => {
  const errors = validateBookingForm({
    fullName: 'Jordan Lee',
    contact: '(303) 555-0174',
    vehicle: '2020 Toyota 4Runner SR5',
    service: 'Brake & Suspension',
    preferredDay: 'Thursday',
    notes: 'Vibration braking downhill on I-70.',
  });

  assert.equal(hasValidationErrors(errors), false);
});

test('generateReferenceId formats deterministic IW date-time code', () => {
  const sampleDate = new Date(2026, 11, 28, 10, 45);
  assert.equal(generateReferenceId(sampleDate), 'IW-261228-0645');
});

test('createBookingConfirmation trims user input and preserves notes', () => {
  const sampleDate = new Date(2026, 11, 28, 9, 15);
  const confirmation = createBookingConfirmation(
    {
      fullName: '  Alex Rivera  ',
      contact: '  alex@denvermail.example ',
      vehicle: ' 2018 Subaru Outback ',
      service: 'Engine & Diagnostics',
      preferredDay: 'Next Available',
      notes: '  Check-engine light on cold start.  ',
    },
    sampleDate
  );

  assert.equal(confirmation.referenceId, 'IW-261228-0555');
  assert.equal(confirmation.values.fullName, 'Alex Rivera');
  assert.equal(confirmation.values.contact, 'alex@denvermail.example');
  assert.equal(confirmation.values.vehicle, '2018 Subaru Outback');
  assert.equal(confirmation.values.notes, 'Check-engine light on cold start.');
});

test('nextInspectionIndex cycles cleanly across checkpoint bounds', () => {
  assert.equal(nextInspectionIndex(0, 4), 1);
  assert.equal(nextInspectionIndex(3, 4), 0);
  assert.equal(nextInspectionIndex(0, 0), 0);
});
