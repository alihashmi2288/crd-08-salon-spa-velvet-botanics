'use client';

import { useState } from 'react';
import { BookingDrawer, type BookingPrefill } from '@/components/BookingDrawer';
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  GiftIcon,
  LeafMark,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
} from '@/components/Icons';
import {
  GIFT_AMOUNTS,
  PRACTITIONERS,
  SERVICE_CATEGORIES,
  SPA_PACKAGES,
  STUDIO_HOURS,
  TESTIMONIALS,
  type ServiceCategoryId,
} from '@/data/salonData';
import { AppConfig } from '@/utils/AppConfig';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#practitioners', label: 'Practitioners' },
  { href: '#packages', label: 'Packages' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
];

export function VelvetBotanicsSite() {
  const [activeCategoryId, setActiveCategoryId] = useState<ServiceCategoryId>('hair-styling');
  const [selectedPractitionerId, setSelectedPractitionerId] = useState<string>(
    PRACTITIONERS[0]?.id ?? 'clara',
  );
  const [selectedGiftAmount, setSelectedGiftAmount] = useState<number>(GIFT_AMOUNTS[1]);
  const [giftDelivery, setGiftDelivery] = useState<'digital' | 'linen'>('linen');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SERVICE_CATEGORIES[0]!;
  const activePractitioner =
    PRACTITIONERS.find((p) => p.id === selectedPractitionerId) ?? PRACTITIONERS[0]!;

  const openBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill ?? null);
    setDrawerOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f3ee] text-[#23201b]">
      {/* Skip to content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#23201b] focus:px-4 focus:py-2 focus:text-sm focus:text-[#f7f3ee]"
      >
        Skip to main content
      </a>

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#dfd7cb]/80 bg-[#f7f3ee]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6 md:px-10 lg:px-12">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#23201b] transition-opacity hover:opacity-80"
          >
            <LeafMark className="h-5 w-5 text-[#4d6654]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[23px] font-medium tracking-[-0.01em]">
                {AppConfig.name}
              </span>
              <span className="mt-0.5 text-[10px] tracking-[0.14em] text-[#635b4f] uppercase">
                Portland
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium tracking-[0.01em] text-[#3d3830] transition-colors hover:text-[#23201b]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden min-h-10 items-center justify-center rounded-sm bg-[#4d6654] px-5 text-[13.5px] font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243] md:inline-flex"
            >
              Reserve a Ritual
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#dfd7cb] text-[#23201b] md:hidden"
            >
              {mobileMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#dfd7cb] bg-[#fdfbf8] px-6 py-5 md:hidden"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 text-base font-medium text-[#23201b]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-[#4d6654] px-5 text-sm font-medium text-[#f7f3ee]"
                >
                  Reserve a Ritual
                </button>
              </div>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content">
        {/* Atmospheric Hero */}
        <section id="top" className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-20 md:px-10 md:pt-16 md:pb-24 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pt-20 lg:pb-28">
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                <span className="inline-block h-px w-8 bg-[#a88963]" aria-hidden="true" />
                <span>Pearl District · Portland, Oregon</span>
              </div>

              <h1 className="font-display text-[clamp(2.85rem,5.4vw,4.85rem)] leading-[1.03] font-normal tracking-[-0.02em] text-[#23201b]">
                Unhurried care for hair, skin, and quiet stillness.
              </h1>

              <p className="mt-6 max-w-xl text-[16.5px] leading-[1.68] text-[#3d3830]">
                Velvet Botanics is a holistic hair salon, facial studio, and day spa rooted in
                low-tox botanical formulations, calm architectural rooms, and restorative one-on-one
                craft.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#4d6654] px-7 text-sm font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243]"
                >
                  <span>Reserve a Ritual</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <a
                  href="#menu"
                  className="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#dfd7cb] bg-[#fdfbf8] px-7 text-sm font-medium text-[#23201b] transition-colors hover:border-[#23201b]"
                >
                  Explore Service Menu
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#dfd7cb] pt-7">
                <div>
                  <dt className="text-xs text-[#635b4f]">Formulations</dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#23201b]">
                    Ammonia-free
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#635b4f]">Guest rating</dt>
                  <dd className="tabular-nums mt-1 font-display text-2xl font-medium text-[#23201b]">
                    4.9 / 5
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#635b4f]">Sessions</dt>
                  <dd className="mt-1 font-display text-2xl font-medium text-[#23201b]">
                    1-on-1 pace
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="overflow-hidden rounded-sm border border-[#dfd7cb] bg-[#efe9e0]">
                  <img
                    src="/images/ritual-facial.jpg"
                    alt="Sunlit interior of Velvet Botanics salon and spa featuring muted sage plaster walls, draped linen bed, and stoneware clay mask bowls"
                    className="aspect-[4/5] w-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#635b4f]">
                  <span>Suite 01 · Morning Light Sanctuary</span>
                  <span className="tabular-nums">Open Tue – Sun</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Band on Soft Linen */}
        <section className="border-y border-[#dfd7cb] bg-[#efe9e0]">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-12 md:px-10 md:py-20 lg:px-12">
            <div className="md:col-span-4">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                Our Philosophy
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.15] font-normal text-[#23201b] md:text-4xl">
                Quiet materials. Honest botanicals.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 md:col-span-8">
              <div>
                <div className="mb-3 h-px w-10 bg-[#a88963]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#23201b]">Low-Tox Apothecary</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d3830]">
                  We formulate exclusively with mineral clays, cold-pressed Pacific Northwest oils,
                  and ammonia-free pigments—gentle on hair, scalp, and studio air.
                </p>
              </div>
              <div>
                <div className="mb-3 h-px w-10 bg-[#a88963]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#23201b]">Zero Double-Booking</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d3830]">
                  Every chair and treatment suite is reserved strictly for you. No rushed blowouts,
                  no overlapping color processing, no crowded waiting room.
                </p>
              </div>
              <div>
                <div className="mb-3 h-px w-10 bg-[#a88963]" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[#23201b]">Sensory Rest</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d3830]">
                  Warm hinoki towels, soft daylight plaster rooms, and house-steeped herbal tea
                  frame every visit from the moment you step inside.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Move: Curated Service Menu Ledger */}
        <section id="menu" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
            <div className="flex flex-col justify-between gap-6 border-b border-[#dfd7cb] pb-8 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                  Service Menu
                </p>
                <h2 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">
                  Curated rituals & transparent pricing
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Service categories"
                className="flex flex-wrap gap-2"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategoryId;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      id={`tab-${category.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${category.id}`}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`min-h-10 rounded-full border px-4.5 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'border-[#4d6654] bg-[#4d6654] text-[#f7f3ee]'
                          : 'border-[#dfd7cb] bg-[#fdfbf8] text-[#3d3830] hover:border-[#23201b] hover:text-[#23201b]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id={`panel-${activeCategory.id}`}
              aria-labelledby={`tab-${activeCategory.id}`}
              className="animate-vb-fade mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14"
              key={activeCategory.id}
            >
              {/* Visual plate & category intro */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-sm border border-[#dfd7cb] bg-[#efe9e0]">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </div>
                <div className="mt-6 space-y-2.5">
                  <h3 className="font-display text-3xl font-normal text-[#23201b]">
                    {activeCategory.heading}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3d3830]">
                    {activeCategory.description}
                  </p>
                </div>
              </div>

              {/* Hairline-ruled editorial ledger */}
              <div className="divide-y divide-[#dfd7cb] border-t border-b border-[#dfd7cb] lg:col-span-7">
                {activeCategory.services.map((service) => (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-start sm:gap-6"
                  >
                    <div className="max-w-lg space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="font-display text-[23px] leading-snug font-medium text-[#23201b]">
                          {service.name}
                        </h4>
                        {service.tag ? (
                          <span className="rounded-full bg-[#e8ede8] px-2.5 py-0.5 text-[11px] font-medium text-[#3d5243]">
                            {service.tag}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-sm leading-relaxed text-[#3d3830]">{service.summary}</p>
                      <p className="text-xs text-[#635b4f]">
                        <span className="font-medium text-[#7a6040]">Botanicals:</span>{' '}
                        {service.botanicals}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-5 sm:flex-col sm:items-end sm:gap-2.5">
                      <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0">
                        <span className="tabular-nums text-lg font-medium text-[#23201b]">
                          ${service.price}
                        </span>
                        <span className="tabular-nums text-xs text-[#635b4f]">
                          {service.duration}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking({
                            serviceLabel: service.name,
                          })
                        }
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-[#dfd7cb] bg-[#fdfbf8] px-4 text-xs font-medium text-[#23201b] transition-colors hover:border-[#4d6654] hover:bg-[#4d6654] hover:text-[#f7f3ee]"
                      >
                        <span>Reserve</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Practitioners Showcase */}
        <section
          id="practitioners"
          className="scroll-mt-20 border-y border-[#dfd7cb] bg-[#efe9e0] py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                Meet the Artists
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">
                Practitioners guided by craft & calm
              </h2>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              {/* Practitioner selector list */}
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {PRACTITIONERS.map((person) => {
                  const selected = person.id === selectedPractitionerId;
                  return (
                    <button
                      key={person.id}
                      type="button"
                      onClick={() => setSelectedPractitionerId(person.id)}
                      aria-pressed={selected}
                      className={`flex items-center gap-4 rounded-sm border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#4d6654] bg-[#fdfbf8]'
                          : 'border-[#dfd7cb] bg-[#f7f3ee]/70 hover:bg-[#fdfbf8]'
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-medium ${
                          selected
                            ? 'bg-[#4d6654] text-[#f7f3ee]'
                            : 'border border-[#dfd7cb] bg-[#efe9e0] text-[#23201b]'
                        }`}
                      >
                        {person.initials}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl font-medium text-[#23201b]">
                          {person.name}
                        </p>
                        <p className="truncate text-xs text-[#635b4f]">{person.role}</p>
                      </div>
                      <ArrowRightIcon
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          selected ? 'translate-x-0.5 text-[#4d6654]' : 'text-[#635b4f]/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active practitioner detail plate */}
              <div
                key={activePractitioner.id}
                className="animate-vb-fade flex flex-col justify-between rounded-sm border border-[#dfd7cb] bg-[#fdfbf8] p-7 sm:p-10 lg:col-span-7"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#dfd7cb] pb-5">
                    <div>
                      <h3 className="font-display text-3xl font-normal text-[#23201b] sm:text-4xl">
                        {activePractitioner.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#4d6654]">
                        {activePractitioner.role}
                      </p>
                    </div>
                    <span className="text-xs text-[#635b4f]">{activePractitioner.accentNote}</span>
                  </div>

                  <blockquote className="mt-7 font-display text-2xl leading-[1.35] font-normal text-[#23201b] italic">
                    “{activePractitioner.philosophy}”
                  </blockquote>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium tracking-[0.08em] text-[#7a6040] uppercase">
                        Specialties
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-sm text-[#3d3830]">
                        {activePractitioner.specialties.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span
                              className="inline-block h-1 w-1 rounded-full bg-[#4d6654]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium tracking-[0.08em] text-[#7a6040] uppercase">
                          Favorite Botanical
                        </p>
                        <p className="mt-1.5 text-sm text-[#3d3830]">
                          {activePractitioner.favoriteBotanical}
                        </p>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-[#3d3830]">
                        <div>
                          <p className="text-xs text-[#635b4f]">Experience</p>
                          <p className="tabular-nums font-medium text-[#23201b]">
                            {activePractitioner.experience}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-[#635b4f]">In studio</p>
                          <p className="font-medium text-[#23201b]">
                            {activePractitioner.studioDays}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-9 flex flex-col gap-3 border-t border-[#dfd7cb] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-[#635b4f]">
                    Accepting new guests for seasonal bookings
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        practitionerName: activePractitioner.name,
                      })
                    }
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#4d6654] px-6 text-sm font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243]"
                  >
                    <span>Request with {activePractitioner.name.split(' ')[0]}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Spa Packages & Gift Cards */}
        <section id="packages" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                Sanctuary Packages
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">
                Extended hours of botanical rest
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {SPA_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-sm border p-7 sm:p-8 ${
                    pkg.featured
                      ? 'border-[#4d6654] bg-[#fdfbf8]'
                      : 'border-[#dfd7cb] bg-[#fdfbf8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums text-xs font-medium tracking-[0.06em] text-[#7a6040] uppercase">
                        {pkg.duration}
                      </span>
                      {pkg.featured ? (
                        <span className="rounded-full bg-[#e8ede8] px-2.5 py-0.5 text-[11px] font-medium text-[#3d5243]">
                          Most cherished
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-normal text-[#23201b]">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3d3830]">{pkg.subtitle}</p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#dfd7cb] pt-5 text-sm text-[#3d3830]">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4d6654]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[#dfd7cb] pt-6">
                    <div className="flex items-baseline justify-between">
                      <span className="tabular-nums font-display text-3xl font-medium text-[#23201b]">
                        ${pkg.price}
                      </span>
                      <span className="text-xs text-[#635b4f]">{pkg.idealFor}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBooking({
                          serviceLabel: pkg.name,
                        })
                      }
                      className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm px-5 text-sm font-medium transition-colors ${
                        pkg.featured
                          ? 'bg-[#4d6654] text-[#f7f3ee] hover:bg-[#3d5243]'
                          : 'border border-[#dfd7cb] bg-[#f7f3ee] text-[#23201b] hover:border-[#23201b]'
                      }`}
                    >
                      <span>Reserve Package</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Gift Card Module */}
            <div className="mt-14 grid items-center gap-10 rounded-sm border border-[#dfd7cb] bg-[#efe9e0] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                  <GiftIcon className="h-4 w-4 text-[#7a6040]" />
                  <span>Digital & Linen Gift Cards</span>
                </div>
                <h3 className="font-display text-3xl leading-tight font-normal text-[#23201b] md:text-4xl">
                  Give an unhurried afternoon to someone you love.
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[#3d3830]">
                  Redeemable across every haircut, botanical color service, facial ritual, and
                  apothecary shelf item. Cards never expire.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {GIFT_AMOUNTS.map((amount) => {
                    const active = selectedGiftAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setSelectedGiftAmount(amount)}
                        className={`tabular-nums min-h-10 rounded-sm border px-5 text-sm font-medium transition-colors ${
                          active
                            ? 'border-[#23201b] bg-[#23201b] text-[#f7f3ee]'
                            : 'border-[#dfd7cb] bg-[#fdfbf8] text-[#23201b] hover:border-[#23201b]'
                        }`}
                      >
                        ${amount}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setGiftDelivery('linen')}
                    className={`min-h-9 rounded-full border px-4 text-xs font-medium transition-colors ${
                      giftDelivery === 'linen'
                        ? 'border-[#4d6654] bg-[#e8ede8] text-[#3d5243]'
                        : 'border-[#dfd7cb] bg-transparent text-[#635b4f]'
                    }`}
                  >
                    Hand-stamped linen envelope
                  </button>
                  <button
                    type="button"
                    onClick={() => setGiftDelivery('digital')}
                    className={`min-h-9 rounded-full border px-4 text-xs font-medium transition-colors ${
                      giftDelivery === 'digital'
                        ? 'border-[#4d6654] bg-[#e8ede8] text-[#3d5243]'
                        : 'border-[#dfd7cb] bg-transparent text-[#635b4f]'
                    }`}
                  >
                    Instant email delivery
                  </button>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        serviceLabel: 'Digital or Linen Gift Card Request',
                        notes: `Gift Card Request: $${selectedGiftAmount} (${
                          giftDelivery === 'linen'
                            ? 'Hand-stamped linen envelope for pickup/mail'
                            : 'Instant digital email delivery'
                        })`,
                      })
                    }
                    className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#4d6654] px-6 text-sm font-medium text-[#f7f3ee] transition-colors hover:bg-[#3d5243]"
                  >
                    <span>Request ${selectedGiftAmount} Gift Card</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Tactile preview card */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto flex aspect-[16/10] max-w-md flex-col justify-between rounded-sm border border-[#a88963]/50 bg-[#1e241f] p-7 text-[#f7f3ee]">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-2xl font-normal tracking-[-0.01em]">
                        {AppConfig.name}
                      </p>
                      <p className="text-[11px] tracking-[0.12em] text-[#dfd7cb]/80 uppercase">
                        Sanctuary Voucher
                      </p>
                    </div>
                    <LeafMark className="h-5 w-5 text-[#a88963]" />
                  </div>
                  <div className="flex items-end justify-between border-t border-[#f7f3ee]/15 pt-4">
                    <div>
                      <p className="text-[11px] text-[#dfd7cb]/75">
                        {giftDelivery === 'linen' ? 'Linen Envelope Edition' : 'Digital Edition'}
                      </p>
                      <p className="text-xs text-[#dfd7cb]/90">Pearl District · Portland, OR</p>
                    </div>
                    <p className="tabular-nums font-display text-3xl font-normal text-[#f7f3ee]">
                      ${selectedGiftAmount}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="reviews"
          className="scroll-mt-20 border-t border-[#dfd7cb] bg-[#fdfbf8] py-20 md:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                Guest Notes
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[-0.015em]">
                Words from returning guests
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between border-t border-[#dfd7cb] pt-6"
                >
                  <blockquote className="font-display text-[22px] leading-[1.4] font-normal text-[#23201b]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 space-y-0.5">
                    <p className="text-sm font-medium text-[#23201b]">{item.author}</p>
                    <p className="text-xs text-[#635b4f]">{item.detail}</p>
                    <p className="text-xs text-[#7a6040]">{item.ritual}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Evening Sanctuary Closing CTA */}
        <section className="bg-[#1e241f] text-[#f7f3ee]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10 lg:px-12 lg:py-24">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-[0.12em] text-[#a88963] uppercase">
                Begin Your Visit
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.08] font-normal">
                Step out of the rush for an hour built solely for rest.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#dfd7cb]/90">
                Appointments open six weeks in advance. First-time guests receive a complimentary
                botanical consultation and herbal tea pairing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-[#f7f3ee] px-8 text-sm font-medium text-[#23201b] transition-colors hover:bg-[#efe9e0]"
            >
              <span>Reserve a Ritual</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Visit & Studio Hours */}
        <section id="visit" className="scroll-mt-20 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12 md:px-10 lg:px-12">
            <div className="space-y-5 md:col-span-6">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7a6040] uppercase">
                Visit the Sanctuary
              </p>
              <h2 className="font-display text-4xl leading-tight font-normal text-[#23201b]">
                Find us in the Pearl District
              </h2>
              <div className="space-y-4 pt-2 text-sm leading-relaxed text-[#3d3830]">
                <p className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4d6654]" />
                  <span>
                    <strong className="font-medium text-[#23201b]">{AppConfig.address}</strong>
                    <br />
                    Two blocks from Jamison Square · Streetcar NS Line stop at NW 11th & Glisan
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-[#4d6654]" />
                  <span className="tabular-nums">{AppConfig.phone}</span>
                  <span className="text-[#dfd7cb]">|</span>
                  <span>{AppConfig.email}</span>
                </p>
              </div>
              <p className="text-xs leading-relaxed text-[#635b4f]">
                Complimentary two-hour validated parking is available at the North Park garage on NW
                12th Ave. Please arrive 10 minutes early to settle in with tea.
              </p>
            </div>

            <div className="rounded-sm border border-[#dfd7cb] bg-[#fdfbf8] p-7 sm:p-8 md:col-span-6">
              <div className="flex items-center gap-2.5 border-b border-[#dfd7cb] pb-4">
                <ClockIcon className="h-4 w-4 text-[#4d6654]" />
                <h3 className="font-display text-2xl font-medium text-[#23201b]">Studio Hours</h3>
              </div>
              <dl className="divide-y divide-[#dfd7cb] text-sm">
                {STUDIO_HOURS.map((row) => (
                  <div key={row.day} className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-medium text-[#23201b]">{row.day}</dt>
                    <dd className="tabular-nums text-right text-[#3d3830]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer with Required Agency Credit */}
      <footer className="border-t border-[#dfd7cb] bg-[#efe9e0]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 lg:px-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center gap-2.5">
                <LeafMark className="h-5 w-5 text-[#4d6654]" />
                <span className="font-display text-2xl font-medium text-[#23201b]">
                  {AppConfig.name}
                </span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#3d3830]">
                {AppConfig.tagline} in Portland’s Pearl District. Low-tox pigments, calm
                craftsmanship, and unhurried restorative care.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.1em] text-[#23201b] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3d3830]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-[#23201b]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.1em] text-[#23201b] uppercase">
                Appointments
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#3d3830]">
                {AppConfig.address}
                <br />
                <span className="tabular-nums">{AppConfig.phone}</span>
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#4d6654] underline decoration-[#4d6654]/40 underline-offset-4 transition-colors hover:text-[#3d5243]"
              >
                <span>Request an appointment</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#dfd7cb] pt-7 pb-10 text-xs text-[#635b4f] sm:flex-row sm:items-center md:pb-0">
            <p>© {new Date().getFullYear()} {AppConfig.name}. Fictional demonstration brand.</p>
            <p className="font-medium text-[#3d3830]">
              Concept &amp; Build by Creative Realm Designs · Customizable Template
            </p>
          </div>
        </div>
      </footer>

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        prefill={bookingPrefill}
      />
    </div>
  );
}
