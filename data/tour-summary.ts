import prices from "./tour-prices.json";
import { trips, money, type Trip } from "./tours";

export function fareSummary(t: Trip) {
  const rows = prices[trips.indexOf(t)];
  const min = Math.min(...rows.flat().map(r => r.price));
  const sizes = rows.flatMap((a, j) => a.some(x => x.price === min) ? [j + 2] : []);
  const group = sizes.length === 1 ? String(sizes[0]) : sizes[0] + "–" + sizes[sizes.length - 1];
  return {
    price: (t.slug === "vang-vieng-3-days-2-nights" ? "ราคาประมาณการเริ่มต้น " : "เริ่มต้น ") + money(min) + " บาท/คน",
    terms: "รถตู้รับด่านฝั่งลาว · " + group + " คน",
  };
}

export function startingFare(t: Trip) {
  const { price, terms } = fareSummary(t);
  return price + " · " + terms;
}
