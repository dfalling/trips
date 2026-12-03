import { type Listing, PUBLIC_URL, type Trip, tripUrl } from "./service";

/** Metadata for link previews (Open Graph / Twitter), read by WhatsApp, iMessage, Slack and friends. */
export type Preview = {
  title: string;
  tabTitle: string;
  description: string;
  image: string;
  url: string;
};

const MONTH_FMT = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

function dateParts(s: string): [number, number, number] | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

/** "12–19 Jul 2026", "28 Jun – 3 Jul 2026", "12 Jul 2026", or "" when neither date is set. */
export function formatDateRange(start: string | null, end: string | null): string {
  const a = start ? dateParts(start) : null;
  const b = end ? dateParts(end) : null;
  const month = (d: [number, number, number]) => MONTH_FMT.format(new Date(Date.UTC(d[0], d[1] - 1, 1)));
  const day = (d: [number, number, number]) => `${d[2]} ${month(d)} ${d[0]}`;
  if (a && b) {
    if (a[0] === b[0] && a[1] === b[1]) return `${a[2]}–${b[2]} ${month(a)} ${a[0]}`;
    if (a[0] === b[0]) return `${a[2]} ${month(a)} – ${b[2]} ${month(b)} ${a[0]}`;
    return `${day(a)} – ${day(b)}`;
  }
  if (a) return day(a);
  if (b) return day(b);
  return "";
}

/** Preview for a trip's link: its name, a one-line summary, and the first listing photo as the image. */
export function tripPreview(trip: Trip, listings: Listing[]): Preview {
  const where = trip.destination ? ` in ${trip.destination}` : "";
  const when = formatDateRange(trip.start_date, trip.end_date);
  const people = `${trip.group_size} ${trip.group_size === 1 ? "person" : "people"}`;
  const n = listings.length;
  const head =
    n > 0
      ? `${n} ${n === 1 ? "place" : "places"} to stay${where} for ${people}`
      : `A shared board for choosing a place to stay${where} for ${people}`;
  const own = trip.description?.trim();
  return {
    title: trip.name,
    tabTitle: `${trip.name} · Trips`,
    description:
      own ?? `${head}${when ? ` · ${when}` : ""}.${n > 0 ? " Compare photos, prices, votes and comments." : ""}`,
    image: listings.find((l) => l.photos.length > 0)?.photos[0] ?? `${PUBLIC_URL}/og.png`,
    url: tripUrl(trip.id),
  };
}

export const homePreview: Preview = {
  title: "Trips — compare places to stay with your group",
  tabTitle: "Trips",
  description: "Compare places to stay with your group: a table, a map, photos, votes and comments.",
  image: `${PUBLIC_URL}/og.png`,
  url: `${PUBLIC_URL}/`,
};
