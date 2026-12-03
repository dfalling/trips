import { describe, expect, test } from "bun:test";
import { formatDateRange, homePreview, tripPreview } from "./preview";
import { type Listing, PUBLIC_URL, type Trip, tripUrl } from "./service";

const trip = (over: Partial<Trip> = {}): Trip => ({
  id: "abc123",
  name: "Algarve Week",
  description: null,
  destination: "Algarve",
  start_date: "2026-07-12",
  end_date: "2026-07-19",
  group_size: 6,
  currency: "EUR",
  notes: null,
  version: 1,
  created_at: "",
  updated_at: "",
  ...over,
});

const listing = (photos: string[], over: Partial<Listing> = {}): Listing => ({
  id: 1,
  title: "Villa",
  url: null,
  status: "candidate",
  notes: null,
  address: null,
  lat: null,
  lng: null,
  location_approx: false,
  photos,
  facts: {},
  values: {},
  votes: 0,
  comment_count: 0,
  created_at: "",
  updated_at: "",
  ...over,
});

describe("formatDateRange", () => {
  test("same month", () => {
    expect(formatDateRange("2026-07-12", "2026-07-19")).toBe("12–19 Jul 2026");
  });
  test("same year, different months", () => {
    expect(formatDateRange("2026-06-28", "2026-07-03")).toBe("28 Jun – 3 Jul 2026");
  });
  test("different years", () => {
    expect(formatDateRange("2026-12-30", "2027-01-02")).toBe("30 Dec 2026 – 2 Jan 2027");
  });
  test("single date", () => {
    expect(formatDateRange("2026-07-12", null)).toBe("12 Jul 2026");
    expect(formatDateRange(null, "2026-07-12")).toBe("12 Jul 2026");
  });
  test("no dates", () => {
    expect(formatDateRange(null, null)).toBe("");
  });
});

describe("tripPreview", () => {
  test("uses the first listing photo as the image", () => {
    const p = tripPreview(trip(), [
      listing([]),
      listing(["https://cdn.example/b.jpg"]),
      listing(["https://cdn.example/c.jpg"]),
    ]);
    expect(p.image).toBe("https://cdn.example/b.jpg");
  });
  test("falls back to the share image when no listing has photos", () => {
    const p = tripPreview(trip(), [listing([])]);
    expect(p.image).toBe(`${PUBLIC_URL}/og.png`);
  });
  test("describes the listings, destination, group and dates", () => {
    const p = tripPreview(trip(), [listing([]), listing([])]);
    expect(p.title).toBe("Algarve Week");
    expect(p.tabTitle).toBe("Algarve Week · Trips");
    expect(p.description).toBe(
      "2 places to stay in Algarve for 6 people · 12–19 Jul 2026. Compare photos, prices, votes and comments.",
    );
    expect(p.url).toBe(tripUrl("abc123"));
  });
  test("empty trip, no destination or dates", () => {
    const p = tripPreview(trip({ destination: null, start_date: null, end_date: null, group_size: 1 }), []);
    expect(p.description).toBe("A shared board for choosing a place to stay for 1 person.");
  });
  test("uses the trip's own description when set", () => {
    const p = tripPreview(trip({ description: "Surf and sun for Henk's 40th" }), [listing([])]);
    expect(p.description).toBe("Surf and sun for Henk's 40th");
  });
});

describe("homePreview", () => {
  test("points at the share image and site root", () => {
    expect(homePreview.image).toBe(`${PUBLIC_URL}/og.png`);
    expect(homePreview.url).toBe(`${PUBLIC_URL}/`);
  });
});
