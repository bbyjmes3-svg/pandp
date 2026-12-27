export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  contactEmail: string;
  affiliate: {
    travelpayoutsMarker: string;
    bookingAid: string;
    viatorPid: string;
    sandalsBaseUrl: string;
    insuranceUrl: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "Piton & Palm",
  brandTagline: "Saint Lucia Escapes",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pitonandpalm.com",
  affiliate: {
    travelpayoutsMarker: process.env.NEXT_PUBLIC_TP_MARKER || "626320",
    bookingAid: process.env.NEXT_PUBLIC_BOOKING_AID || "",
    viatorPid: process.env.NEXT_PUBLIC_VIATOR_PID || "",
    sandalsBaseUrl:
      process.env.NEXT_PUBLIC_SANDALS_AFFILIATE_URL ||
      "https://www.sandals.com/saint-lucia/",
    insuranceUrl:
      process.env.NEXT_PUBLIC_INSURANCE_URL ||
      "https://safetywing.com/nomad-insurance",
  },
};

export function buildFlightBookingUrl(params: {
  origin: string;
  departDate: string;
  returnDate: string;
  adults: number;
}): string {
  const originCode = params.origin.trim().toUpperCase().slice(0, 3) || "JFK";
  const marker = siteConfig.affiliate.travelpayoutsMarker;

  // Format YYMMDD for Aviasales / Travelpayouts flight search format (e.g. JFK1205UVF17052)
  const formatCompact = (iso: string) => {
    const parts = iso.split("-");
    if (parts.length !== 3) return "";
    return `${parts[2]}${parts[1]}`;
  };

  const dep = formatCompact(params.departDate);
  const ret = formatCompact(params.returnDate);

  if (marker && dep && ret) {
    return `https://www.aviasales.com/search/${originCode}${dep}UVF${ret}${params.adults}?marker=${encodeURIComponent(marker)}`;
  }

  const query = encodeURIComponent(
    `Flights from ${originCode} to UVF on ${params.departDate} returning ${params.returnDate}`
  );
  return `https://www.google.com/travel/flights?q=${query}`;
}

export function buildResortBookingUrl(params: {
  resortName: string;
  isSandals?: boolean;
  checkIn: string;
  checkOut: string;
  adults: number;
}): string {
  if (params.isSandals) {
    return siteConfig.affiliate.sandalsBaseUrl;
  }

  const base = "https://www.booking.com/searchresults.html";
  const search = new URLSearchParams({
    ss: `${params.resortName}, Saint Lucia`,
    checkin: params.checkIn,
    checkout: params.checkOut,
    group_adults: String(params.adults),
  });

  if (siteConfig.affiliate.bookingAid) {
    search.set("aid", siteConfig.affiliate.bookingAid);
  }

  return `${base}?${search.toString()}`;
}

export function buildExcursionBookingUrl(query: string): string {
  const search = new URLSearchParams({
    text: `${query} Saint Lucia`,
  });

  if (siteConfig.affiliate.viatorPid) {
    search.set("pid", siteConfig.affiliate.viatorPid);
    search.set("mcid", "42383");
    search.set("medium", "link");
  }

  return `https://www.viator.com/Saint-Lucia/d38-ttd?${search.toString()}`;
}
