import site from '../data/site.json';
import hours from '../data/hours.json';
import menu from '../data/menu.json';
import reviews from '../data/reviews.json';
import gallery from '../data/gallery.json';

export { site, hours, menu, reviews, gallery };

export const bookingUrl = site.booking.url || '/reservations';
export const bookingExternal = Boolean(site.booking.url);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapQuery || site.address.display)}`;
export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery || site.address.display)}&output=embed`;

export const tagLabels: Record<string, string> = {
  vegetarian: 'Vegetarian', vegan: 'Vegan', spicy: 'Spicy', nuts: 'Contains nuts', signature: "Chef's signature",
};

export const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export const pageTitle = (t?: string) =>
  t ? `${t} | ${site.name}` : `${site.name} | ${site.cuisine} Restaurant in ${site.area}, Singapore`;
