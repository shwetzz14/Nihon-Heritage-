import type { HeritageSite } from '../types/heritage';

export interface SiteBookingLinks {
  klookTickets: string;
  getYourGuide: string;
  bookingHotels: string;
  agodaHotels: string;
  klookJrPass: string;
  smartEx: string;
  googleFlights: string;
}

export function getSiteBookingLinks(site: HeritageSite): SiteBookingLinks {
  const siteQuery = encodeURIComponent(site.name_en);
  const ticketQuery = encodeURIComponent(`${site.name_en} tickets`);
  const hotelQuery = encodeURIComponent(`${site.name_en} Japan`);
  const flightsQuery = encodeURIComponent(`Flights to ${site.prefecture_en} Japan`);

  return {
    klookTickets: `https://www.klook.com/search/result/?query=${ticketQuery}`,
    getYourGuide: `https://www.getyourguide.com/s/?q=${siteQuery}`,
    bookingHotels: `https://www.booking.com/searchresults.html?ss=${hotelQuery}`,
    agodaHotels: `https://www.agoda.com/search?text=${hotelQuery}`,
    klookJrPass: 'https://www.klook.com/rails-4/1012-japan/',
    smartEx: 'https://smart-ex.jp/en/index.php',
    googleFlights: `https://www.google.com/travel/flights?q=${flightsQuery}`,
  };
}
