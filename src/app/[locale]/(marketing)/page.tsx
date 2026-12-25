import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { VelvetBotanicsSite } from '@/components/VelvetBotanicsSite';
import { AppConfig } from '@/utils/AppConfig';

type IndexPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateMetadata(): Metadata {
  return {
    title: `${AppConfig.name} — Holistic Hair Salon & Day Spa · Portland, OR`,
    description:
      'Unhurried holistic hair styling, ammonia-free botanical color, sculpting facials, and restorative massage in Portland’s Pearl District.',
  };
}

export default async function Index(props: IndexPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return <VelvetBotanicsSite />;
}
