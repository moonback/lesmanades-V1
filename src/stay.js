import { extras, offers, rooms } from "./data.js";
const day = 86400000;
export const iso = (t) => new Date(t).toISOString().slice(0, 10);
export const today = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" }).format(
    new Date(),
  );
export const plus = (d, n) => iso(Date.parse(d) + day * n);
export const date = (
  d,
  options = { day: "numeric", month: "short", year: "numeric" },
) => new Date(d).toLocaleDateString("fr-FR", { timeZone: "UTC", ...options });
export const nights = (start, end) =>
  (Date.parse(end) - Date.parse(start)) / day;
const valid = (d) =>
  /^\d{4}-\d{2}-\d{2}$/.test(d) &&
  Number.isFinite(Date.parse(d)) &&
  iso(d) === d &&
  d >= today() &&
  d <= plus(today(), 730);
export function stay(q) {
  const a = q.get("in"),
    b = q.get("out"),
    adults = Number(q.get("adults")) || 2,
    kids = Number(q.get("kids")) || 0;
  const guests = adults + kids,
    offer = offers.find((o) => o.id === q.get("offer")),
    min = offer?.min || 1;
  const start = valid(a) ? a : null,
    end = start && valid(b) && b > a ? b : null;
  const length = end ? nights(a, b) : 0;
  const party =
    Number.isInteger(adults) &&
    Number.isInteger(kids) &&
    adults >= 1 &&
    kids >= 0 &&
    guests <= 6;
  const ready = party && length >= min && length <= 30;
  const options = rooms.map((r) => {
    const fees = Array.from({ length: Math.min(length, 30) }, (_, i) => {
      const t = new Date(plus(a, i));
      const m = t.getUTCMonth(); // 6=July, 7=Aug
      const highSeason = m === 6 || m === 7;
      const midSeason = m === 4 || m === 5 || m === 8;
      if (r.type === "Emplacements") {
        return r.rate + (highSeason ? 10 : midSeason ? 5 : 0);
      }
      return r.rate + (highSeason ? 38 : midSeason ? 16 : 0);
    });
    const base = fees.reduce((s, v) => s + v, 0);
    const closed = false;
    const discount = offer?.discount
      ? Math.round(base * offer.discount * 100) / 100
      : 0;
    return {
      ...r,
      fees,
      closed,
      available: ready && guests <= r.max && !closed,
      base,
      discount,
      amount: base - discount,
    };
  });
  const room = options.find((r) => r.slug === q.get("room"));
  const selected = extras.filter(
    (x) => x.id === offer?.gift || q.getAll("add").includes(x.id),
  );
  const price = (x) => (x.id === offer?.gift ? 0 : x.price);
  const total =
    (room?.amount || 0) + selected.reduce((s, x) => s + price(x), 0);
  return {
    start,
    end,
    length,
    guests,
    adults,
    kids,
    party,
    offer,
    min,
    ready,
    options,
    room,
    selected,
    total,
    price,
  };
}
