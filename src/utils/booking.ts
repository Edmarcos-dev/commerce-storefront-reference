export interface BookingFormValues {
  fullName: string;
  contact: string;
  vehicle: string;
  service: string;
  preferredDay: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  contact?: string;
  vehicle?: string;
  service?: string;
  preferredDay?: string;
}

export interface BookingConfirmation {
  referenceId: string;
  submittedAt: string;
  values: BookingFormValues;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 10;

export function isValidContact(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.includes('@')) {
    return EMAIL_PATTERN.test(trimmed);
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= PHONE_DIGITS_MIN && digits.length <= 15;
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!isValidContact(values.contact)) {
    errors.contact = 'Enter a valid email address or 10-digit phone number.';
  }

  if (values.vehicle.trim().length < 4) {
    errors.vehicle = 'Include your vehicle year, make, and model (e.g., 2019 Toyota 4Runner).';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.preferredDay.trim()) {
    errors.preferredDay = 'Please choose a preferred day.';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateReferenceId(date: Date = new Date()): string {
  const year = String(date.getFullYear()).slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const timePart = String(date.getHours() * 60 + date.getMinutes()).padStart(4, '0');
  return `IW-${year}${month}${day}-${timePart}`;
}

export function createBookingConfirmation(
  values: BookingFormValues,
  now: Date = new Date()
): BookingConfirmation {
  const sanitizedValues: BookingFormValues = {
    fullName: values.fullName.trim(),
    contact: values.contact.trim(),
    vehicle: values.vehicle.trim(),
    service: values.service.trim(),
    preferredDay: values.preferredDay.trim(),
    notes: values.notes.trim(),
  };

  return {
    referenceId: generateReferenceId(now),
    submittedAt: now.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    values: sanitizedValues,
  };
}

export function nextInspectionIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}
