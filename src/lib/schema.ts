import { site, hours } from './site';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function restaurantSchema(origin: string) {
  const spec = hours.weekly.flatMap((d) =>
    d.closed || !d.periods ? [] : d.periods.map((p) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS.includes(d.day) ? d.day : d.day, opens: p.open, closes: p.close,
    })),
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: site.name,
    description: site.description,
    url: origin,
    image: new URL(site.ogImage, origin).href,
    servesCuisine: site.cuisine,
    priceRange: site.priceRange,
    telephone: site.phone.tel,
    email: site.email,
    address: {
      '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.postalCode,
      addressLocality: 'Singapore', addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.address.lat, longitude: site.address.lng },
    openingHoursSpecification: spec,
    hasMenu: new URL('/menu', origin).href,
    acceptsReservations: new URL(site.booking.url || '/reservations', origin).href,
    sameAs: site.socials.map((s) => s.url),
  };
}
