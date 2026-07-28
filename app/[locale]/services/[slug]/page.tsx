import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FramedPhoto from '@/components/FramedPhoto';
import { getDictionary, isLocale, type Locale } from '@/lib/content';

/** User-supplied engraving plates (public/engravings/), shown exactly as delivered. */
const ENGRAVINGS: Record<string, string> = {
  'location-sourcing': 'service-locations.png',
  'financial-assessment': 'service-assessment.png',
  'transaction-structuring': 'service-structuring.png',
  'stakeholder-coordination': 'service-coordination.png',
};

export const dynamicParams = false;

export function generateStaticParams() {
  // Slugs are shared across locales.
  return getDictionary('en').services4.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const service = dict.services4.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} — MaLa Luminova Partners`,
    description: service.short,
    alternates: {
      languages: {
        en: `/en/services/${slug}`,
        'sr-Latn': `/sr/services/${slug}`,
      },
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const dict = getDictionary(locale);
  const service = dict.services4.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="service-hero">
        <div className="container">
          <Link href={`/${locale}#services`} className="service-hero__crumb">
            ← {dict.servicePage.allServices}
          </Link>
          <p className="kicker kicker--start">
            {dict.servicePage.kicker} · {service.numeral}
          </p>
          <h1 className="inscription service-hero__title">{service.name}</h1>
          <p className="service-hero__intro">{service.intro}</p>
        </div>
      </section>

      <div className="container">
        <hr className="cornice" />
      </div>

      <section className="section">
        <div className="container">
          <div className="memorandum">
            <div className="clause-list">
              {service.sections.map((section) => (
                <div className="clause" key={section.title}>
                  <div>
                    <h2 className="clause__title">{section.title}</h2>
                    <p className="clause__body">{section.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <aside className="memorandum__aside">
              <div className="memorandum__engraving">
                <img
                  src={`/engravings/${ENGRAVINGS[service.slug]}`}
                  alt={`${dict.servicePage.engravingAlt} — ${service.name}`}
                  width={1800}
                  height={1200}
                />
              </div>
              <FramedPhoto
                photo={service.photo}
                placeholderTitle={dict.exhibit.placeholderTitle}
                placeholderHint={dict.exhibit.placeholderHint}
              />
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--stone service-cta">
        <div className="container">
          <h2 className="inscription service-cta__title">{dict.servicePage.ctaHeading}</h2>
          <p className="service-cta__body">{dict.servicePage.ctaBody}</p>
          <Link href={`/${locale}#contact`} className="btn btn-plaque">
            {dict.servicePage.ctaButton}
          </Link>
        </div>
      </section>
    </>
  );
}
