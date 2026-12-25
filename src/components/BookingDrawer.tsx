'use client';

import { useEffect, useId, useState } from 'react';
import { CalendarIcon, CheckIcon, CloseIcon, LeafMark } from '@/components/Icons';
import { PRACTITIONERS, SERVICE_CATEGORIES, SPA_PACKAGES } from '@/data/salonData';

export type BookingPrefill = {
  serviceLabel?: string;
  practitionerName?: string;
  notes?: string;
};

type BookingDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  prefill?: BookingPrefill | null;
};

const ALL_OFFERINGS = [
  ...SERVICE_CATEGORIES.flatMap((cat) =>
    cat.services.map((s) => `${s.name} — ${s.duration} ($${s.price})`),
  ),
  ...SPA_PACKAGES.map((p) => `Package: ${p.name} — ${p.duration} ($${p.price})`),
  'Digital or Linen Gift Card Request',
];

const TIME_WINDOWS = [
  'Morning (9:30 AM – 12:00 PM)',
  'Midday (12:00 PM – 3:00 PM)',
  'Late Afternoon (3:00 PM – 6:30 PM)',
  'First Available Opening',
];

type FormErrors = {
  name?: string;
  email?: string;
  date?: string;
};

function createConfirmationCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VB-${num}`;
}

export function BookingDrawer({ isOpen, onClose, prefill }: BookingDrawerProps) {
  const titleId = useId();
  const [service, setService] = useState<string>(ALL_OFFERINGS[0] ?? '');
  const [practitioner, setPractitioner] = useState<string>('No preference (First available)');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[0] ?? '');
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (prefill?.serviceLabel) {
      const match = ALL_OFFERINGS.find((item) =>
        item.toLowerCase().includes(prefill.serviceLabel!.toLowerCase()),
      );
      setService(match ?? prefill.serviceLabel);
    }

    if (prefill?.practitionerName) {
      setPractitioner(prefill.practitionerName);
    }

    if (prefill?.notes) {
      setNotes(prefill.notes);
    }

    setErrors({});
    setConfirmationCode(null);
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!guestName.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!guestEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!preferredDate) {
      nextErrors.date = 'Please choose a preferred appointment date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setConfirmationCode(createConfirmationCode());
  };

  const resetForAnother = () => {
    setConfirmationCode(null);
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Modal scrim */}
      <button
        type="button"
        aria-label="Close reservation drawer"
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-[#23201b]/40 transition-opacity"
      />

      {/* Drawer panel */}
      <aside className="animate-vb-drawer relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#dfd7cb] bg-[#fdfbf8] text-[#23201b]">
        <div className="flex items-center justify-between border-b border-[#dfd7cb] px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <LeafMark className="h-4 w-4 text-[#4d6654]" />
            <h2 id={titleId} className="font-display text-2xl font-medium tracking-[-0.01em]">
              Reserve a Ritual
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-transparent text-[#3d3830] transition-colors hover:border-[#dfd7cb] hover:bg-[#efe9e0]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {confirmationCode ? (
            <div className="animate-vb-fade space-y-6 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e8ede8] text-[#4d6654]">
                <CheckIcon className="h-6 w-6" />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.08em] text-[#4d6654] uppercase">
                  Request Received · {confirmationCode}
                </p>
                <h3 className="font-display text-3xl leading-tight font-normal">
                  Your quiet hour is on our desk, {guestName.split(' ')[0]}.
                </h3>
                <p className="text-[15px] leading-relaxed text-[#3d3830]">
                  Our Pearl District concierge reviews every appointment request personally and
                  replies to <span className="font-medium text-[#23201b]">{guestEmail}</span>{' '}
                  within one business day to finalize your exact suite time.
                </p>
              </div>

              <dl className="divide-y divide-[#dfd7cb] rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-5 text-sm">
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#635b4f]">Selected ritual</dt>
                  <dd className="text-right font-medium text-[#23201b]">{service}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#635b4f]">Practitioner</dt>
                  <dd className="text-right font-medium text-[#23201b]">{practitioner}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#635b4f]">Preferred date</dt>
                  <dd className="tabular-nums text-right font-medium text-[#23201b]">
                    {preferredDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3.5">
                  <dt className="text-[#635b4f]">Time window</dt>
                  <dd className="text-right font-medium text-[#23201b]">{timeWindow}</dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-[#635b4f]">
                Demo notice: This reservation flow confirms client-side only. No payment or live
                calendar booking is processed in this template showcase.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm bg-[#4d6654] px-5 text-sm font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243]"
                >
                  Return to Sanctuary
                </button>
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-sm border border-[#dfd7cb] bg-transparent px-5 text-sm font-medium text-[#23201b] transition-colors hover:bg-[#efe9e0]"
                >
                  Request Another Ritual
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <p className="text-sm leading-relaxed text-[#635b4f]">
                Choose your preferred treatment and window. No deposit is collected until your
                appointment time is confirmed by our front desk.
              </p>

              <div className="space-y-1.5">
                <label htmlFor="vb-service" className="block text-xs font-medium text-[#23201b]">
                  Service or package
                </label>
                <select
                  id="vb-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] transition-colors focus:border-[#4d6654]"
                >
                  {ALL_OFFERINGS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                  {!ALL_OFFERINGS.includes(service) && service ? (
                    <option value={service}>{service}</option>
                  ) : null}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="vb-practitioner"
                  className="block text-xs font-medium text-[#23201b]"
                >
                  Preferred stylist or therapist
                </label>
                <select
                  id="vb-practitioner"
                  value={practitioner}
                  onChange={(e) => setPractitioner(e.target.value)}
                  className="min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] transition-colors focus:border-[#4d6654]"
                >
                  <option value="No preference (First available)">
                    No preference (First available)
                  </option>
                  {PRACTITIONERS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="vb-date" className="block text-xs font-medium text-[#23201b]">
                    Preferred date
                  </label>
                  <div className="relative">
                    <input
                      id="vb-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.date) {
                          setErrors((prev) => ({ ...prev, date: undefined }));
                        }
                      }}
                      className="tabular-nums min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] transition-colors focus:border-[#4d6654]"
                    />
                  </div>
                  {errors.date ? (
                    <p className="text-xs text-[#8f3428]" role="alert">
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="vb-window" className="block text-xs font-medium text-[#23201b]">
                    Time window
                  </label>
                  <select
                    id="vb-window"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] transition-colors focus:border-[#4d6654]"
                  >
                    {TIME_WINDOWS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-[#dfd7cb] pt-5">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="vb-name" className="block text-xs font-medium text-[#23201b]">
                      Full name
                    </label>
                    <input
                      id="vb-name"
                      type="text"
                      autoComplete="name"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Claire Henderson"
                      className="min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] placeholder:text-[#635b4f]/60 focus:border-[#4d6654]"
                    />
                    {errors.name ? (
                      <p className="text-xs text-[#8f3428]" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="vb-email" className="block text-xs font-medium text-[#23201b]">
                        Email address
                      </label>
                      <input
                        id="vb-email"
                        type="email"
                        autoComplete="email"
                        value={guestEmail}
                        onChange={(e) => {
                          setGuestEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="you@example.com"
                        className="min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] placeholder:text-[#635b4f]/60 focus:border-[#4d6654]"
                      />
                      {errors.email ? (
                        <p className="text-xs text-[#8f3428]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="vb-phone" className="block text-xs font-medium text-[#23201b]">
                        Phone <span className="text-[#635b4f]">(optional)</span>
                      </label>
                      <input
                        id="vb-phone"
                        type="tel"
                        autoComplete="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="(503) 555-0142"
                        className="tabular-nums min-h-11 w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 text-sm text-[#23201b] placeholder:text-[#635b4f]/60 focus:border-[#4d6654]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="vb-notes" className="block text-xs font-medium text-[#23201b]">
                      Sensitivities or ritual notes{' '}
                      <span className="text-[#635b4f]">(optional)</span>
                    </label>
                    <textarea
                      id="vb-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Essential oil preferences, hair goals, or occasion notes..."
                      className="w-full rounded-sm border border-[#dfd7cb] bg-[#f7f3ee] px-3.5 py-2.5 text-sm text-[#23201b] placeholder:text-[#635b4f]/60 focus:border-[#4d6654]"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#4d6654] px-6 text-sm font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243]"
                >
                  <CalendarIcon className="h-4 w-4" />
                  <span>Submit Appointment Request</span>
                </button>
                <p className="mt-2.5 text-center text-xs text-[#635b4f]">
                  24-hour complimentary reschedule policy · Pearl District, Portland
                </p>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
