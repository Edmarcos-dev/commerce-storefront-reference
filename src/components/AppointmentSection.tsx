import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PREFERRED_DAY_OPTIONS,
  SERVICE_OPTIONS,
} from '../data/shopData';
import {
  BookingConfirmation,
  BookingFormValues,
  BookingValidationErrors,
  createBookingConfirmation,
  hasValidationErrors,
  validateBookingForm,
} from '../utils/booking';

interface AppointmentSectionProps {
  preselectedService: string;
  onClearPreselectedService: () => void;
}

const EMPTY_FORM: BookingFormValues = {
  fullName: '',
  contact: '',
  vehicle: '',
  service: '',
  preferredDay: 'Next Available',
  notes: '',
};

export function AppointmentSection({
  preselectedService,
  onClearPreselectedService,
}: AppointmentSectionProps) {
  const [values, setValues] = useState<BookingFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setConfirmation(null);
    setValues((prev) => ({ ...prev, service: preselectedService }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    onClearPreselectedService();
  }, [preselectedService, onClearPreselectedService]);

  const handleFieldChange = (field: keyof BookingFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors && errors[field as keyof BookingValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setConfirmation(createBookingConfirmation(values));
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setConfirmation(null);
  };

  return (
    <section
      id="contact"
      className="bg-white py-20 sm:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#EA580C]">
            Appointment &amp; Estimate Request
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-balance font-display text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl"
          >
            Request your slot or written estimate
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Elena will confirm your appointment window by phone or email within two business
            hours. Need same-day help? Call{' '}
            <a
              href={BUSINESS_INFO.phoneHref}
              className="font-semibold text-[#111827] underline decoration-[#EA580C] underline-offset-4 tabular-nums hover:text-[#EA580C]"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: Validated Booking Form or Confirmation */}
          <div className="rounded border border-gray-200 bg-[#F3F4F6] p-6 sm:p-8 lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#EA580C]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span>Request Received</span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                    Thanks, {confirmation.values.fullName}. We’ll confirm shortly.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    Your simulated request has been logged for{' '}
                    <span className="font-medium text-[#111827]">
                      {BUSINESS_INFO.bookingEmail}
                    </span>
                    . No payment is due until you approve your written estimate.
                  </p>

                  <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-gray-500">Reference Number</dt>
                      <dd className="font-semibold text-[#111827] tabular-nums">
                        {confirmation.referenceId}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-gray-500">Vehicle</dt>
                      <dd className="font-medium text-[#111827]">
                        {confirmation.values.vehicle}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-gray-500">Service Requested</dt>
                      <dd className="font-medium text-[#111827]">
                        {confirmation.values.service}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-gray-500">Preferred Day</dt>
                      <dd className="font-medium text-[#111827]">
                        {confirmation.values.preferredDay}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-gray-500">Contact</dt>
                      <dd className="font-medium text-[#111827]">
                        {confirmation.values.contact}
                      </dd>
                    </div>
                    {confirmation.values.notes && (
                      <div className="py-3">
                        <dt className="text-gray-500">Notes</dt>
                        <dd className="mt-1 text-[#1F2937]">{confirmation.values.notes}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[46px] rounded bg-[#111827] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1F2937] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
                  >
                    Submit Another Request
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded border border-gray-300 px-5 text-sm font-semibold text-[#111827] tabular-nums transition-colors hover:bg-gray-50"
                  >
                    <Phone className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-full-name"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Full Name <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="booking-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      placeholder="Jordan Lee"
                      className={`mt-1.5 block min-h-[46px] w-full rounded border bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C] ${
                        errors.fullName ? 'border-red-600' : 'border-gray-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Phone or Email <span className="text-[#EA580C]">*</span>
                    </label>
                    <input
                      id="booking-contact"
                      name="contact"
                      type="text"
                      value={values.contact}
                      onChange={(e) => handleFieldChange('contact', e.target.value)}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'error-contact' : undefined}
                      placeholder="(303) 555-0192 or you@email.com"
                      className={`mt-1.5 block min-h-[46px] w-full rounded border bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C] ${
                        errors.contact ? 'border-red-600' : 'border-gray-300'
                      }`}
                    />
                    {errors.contact && (
                      <p
                        id="error-contact"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Vehicle Year / Make / Model <span className="text-[#EA580C]">*</span>
                  </label>
                  <input
                    id="booking-vehicle"
                    name="vehicle"
                    type="text"
                    value={values.vehicle}
                    onChange={(e) => handleFieldChange('vehicle', e.target.value)}
                    aria-invalid={Boolean(errors.vehicle)}
                    aria-describedby={errors.vehicle ? 'error-vehicle' : undefined}
                    placeholder="e.g., 2019 Toyota 4Runner SR5"
                    className={`mt-1.5 block min-h-[46px] w-full rounded border bg-white px-3.5 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C] ${
                      errors.vehicle ? 'border-red-600' : 'border-gray-300'
                    }`}
                  />
                  {errors.vehicle && (
                    <p
                      id="error-vehicle"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700"
                    >
                      {errors.vehicle}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Service Needed <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`mt-1.5 block min-h-[46px] w-full rounded border bg-white px-3.5 text-sm text-[#111827] focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C] ${
                        errors.service ? 'border-red-600' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-day"
                      className="block text-sm font-semibold text-[#111827]"
                    >
                      Preferred Day <span className="text-[#EA580C]">*</span>
                    </label>
                    <select
                      id="booking-day"
                      name="preferredDay"
                      value={values.preferredDay}
                      onChange={(e) => handleFieldChange('preferredDay', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDay)}
                      className="mt-1.5 block min-h-[46px] w-full rounded border border-gray-300 bg-white px-3.5 text-sm text-[#111827] focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C]"
                    >
                      {PREFERRED_DAY_OPTIONS.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    Notes or Symptoms <span className="font-normal text-gray-500">(optional)</span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Warning lights, strange noises, mileage, or upcoming trip dates..."
                    className="mt-1.5 block w-full rounded border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-gray-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#EA580C]"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#EA580C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
                  >
                    Request Appointment
                  </button>
                  <p className="text-xs text-gray-500">
                    Written estimate provided before any work begins.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right column: Denver Location, Hours & Stylized Street Map Card */}
          <aside className="flex flex-col justify-between overflow-hidden rounded bg-[#111827] text-white lg:col-span-5">
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-3xl font-bold tracking-tight text-white">
                Visit Our Denver Bay
              </h3>
              <p className="mt-1 text-sm text-gray-400">{BUSINESS_INFO.established}</p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Shop Address</p>
                    <p className="mt-0.5 text-gray-300">{BUSINESS_INFO.address}</p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      Between E Arkansas &amp; E Florida Ave · Free customer parking
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block text-gray-200 underline decoration-white/30 underline-offset-4 tabular-nums transition-colors hover:text-[#EA580C]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Hours (MST)</p>
                    <p className="mt-0.5 text-gray-300 tabular-nums">
                      {BUSINESS_INFO.weekdayHours}
                    </p>
                    <p className="text-gray-300 tabular-nums">{BUSINESS_INFO.saturdayHours}</p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      {BUSINESS_INFO.sundayHours}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-0.5 block truncate text-gray-300 transition-colors hover:text-white"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <a
                      href={`mailto:${BUSINESS_INFO.bookingEmail}`}
                      className="mt-0.5 block truncate text-xs text-gray-400 transition-colors hover:text-white"
                    >
                      Bookings: {BUSINESS_INFO.bookingEmail}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Clean architectural street-grid locator map (no external tile failures) */}
            <div className="relative h-48 w-full overflow-hidden border-t border-white/10 bg-[#0B101B]">
              <svg
                viewBox="0 0 460 190"
                className="h-full w-full"
                role="img"
                aria-label="Street map showing Ironworks Auto Care LLC at 1420 S Broadway in Denver, Colorado near I-25 and E Florida Ave"
              >
                <rect width="460" height="190" fill="#0B101B" />
                {/* Cross streets grid */}
                <g stroke="#1F2937" strokeWidth="2">
                  <line x1="0" y1="36" x2="460" y2="36" />
                  <line x1="0" y1="84" x2="460" y2="84" />
                  <line x1="0" y1="132" x2="460" y2="132" />
                  <line x1="76" y1="0" x2="76" y2="190" />
                  <line x1="158" y1="0" x2="158" y2="190" />
                  <line x1="312" y1="0" x2="312" y2="190" />
                  <line x1="388" y1="0" x2="388" y2="190" />
                </g>
                {/* I-25 highway corridor */}
                <path
                  d="M0 158 C120 148 250 112 460 16"
                  fill="none"
                  stroke="#374151"
                  strokeWidth="8"
                />
                {/* S Broadway primary corridor */}
                <line x1="230" y1="0" x2="230" y2="190" stroke="#4B5563" strokeWidth="7" />
                <line
                  x1="230"
                  y1="0"
                  x2="230"
                  y2="190"
                  stroke="#9CA3AF"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                {/* Subtle labels */}
                <text x="242" y="24" fill="#9CA3AF" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">
                  S Broadway
                </text>
                <text x="22" y="78" fill="#6B7280" fontSize="9.5" fontFamily="Inter, sans-serif">
                  E Arkansas Ave
                </text>
                <text x="22" y="126" fill="#6B7280" fontSize="9.5" fontFamily="Inter, sans-serif">
                  E Florida Ave
                </text>
                <text x="355" y="45" fill="#9CA3AF" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">
                  I-25
                </text>
                <text x="320" y="170" fill="#6B7280" fontSize="9.5" fontFamily="Inter, sans-serif">
                  Platt Park
                </text>
                <text x="22" y="26" fill="#6B7280" fontSize="9.5" fontFamily="Inter, sans-serif">
                  Overland
                </text>
                {/* Shop pin */}
                <circle cx="230" cy="108" r="14" fill="#EA580C" fillOpacity="0.24" />
                <circle cx="230" cy="108" r="6" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="244" y="92" width="138" height="30" rx="4" fill="#111827" stroke="#374151" />
                <text x="253" y="106" fill="#FFFFFF" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">
                  Ironworks Auto Care
                </text>
                <text x="253" y="117" fill="#9CA3AF" fontSize="8.5" fontFamily="Inter, sans-serif">
                  1420 S Broadway · Denver
                </text>
              </svg>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
