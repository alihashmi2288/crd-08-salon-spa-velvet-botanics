import type { LocalePrefixMode } from 'next-intl/routing';

/** Locale prefix strategy for next-intl routing. */
const localePrefix: LocalePrefixMode = 'as-needed';

/** Centralized application configuration for Velvet Botanics */
export const AppConfig = {
  name: 'Velvet Botanics',
  tagline: 'Holistic Hair Salon, Facial Studio & Day Spa',
  city: 'Portland, OR',
  address: '418 NW 11th Ave, Pearl District, Portland, OR 97209',
  phone: '(503) 555-0194',
  email: 'hello@velvetbotanics.example',
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
    localePrefix,
  },
};
