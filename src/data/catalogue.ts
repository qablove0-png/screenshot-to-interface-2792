import { type Device } from "./devices";

export type CatalogueSort = "popular" | "name" | "high" | "low";
export const cataloguePageSize = 24;
export const allDeviceSeries = "All series";

type SeriesRule = readonly [label: string, pattern: RegExp];

const phoneSeriesRules: Record<string, readonly SeriesRule[]> = {
  Apple: [
    ["iPhone SE Series", /^iphone\s+se/i],
    ["iPhone Air Series", /^iphone\s+air/i],
    ["iPhone X Series", /^iphone\s+x/i],
    ...[6, 7, 8, 11, 12, 13, 14, 15, 16, 17].map(
      (generation) =>
        [
          `iPhone ${generation} Series`,
          new RegExp(`^iphone\\s+${generation}(?:e|s)?(?:\\s|$)`, "i"),
        ] as const,
    ),
  ],
  Samsung: [
    ["Galaxy Note Series", /^galaxy\s*note/i],
    ["Galaxy S Series", /^galaxy\s*s/i],
    ["Galaxy A Series", /^galaxy\s*a/i],
    ["Galaxy F Series", /^galaxy\s*f/i],
    ["Galaxy M Series", /^galaxy\s*m/i],
    ["Galaxy Z Series", /^galaxy\s*z/i],
    ["Galaxy J Series", /^galaxy\s*j/i],
  ],
  OnePlus: [
    ["OnePlus Nord Series", /^oneplus\s+nord/i],
    ["OnePlus Open Series", /^oneplus[-\s]+open/i],
    ["OnePlus Number Series", /^oneplus\s+\d/i],
  ],
  Google: [
    ["Pixel Fold Series", /\bpixel\b.*\bfold\b/i],
    ["Pixel a Series", /\bpixel\s+\d+a\b/i],
    ["Pixel Series", /(?:^google\s+)?pixel/i],
  ],
  Vivo: [
    ["Vivo YT Series", /^vivo\s+yt/i],
    ["Vivo X Series", /^vivo\s+x/i],
    ["Vivo V Series", /^vivo\s+v/i],
    ["Vivo Y Series", /^vivo\s+y/i],
    ["Vivo T Series", /^vivo\s+t/i],
    ["Vivo S Series", /^vivo\s+s/i],
    ["Vivo U Series", /^vivo\s+u/i],
    ["Vivo Z Series", /^vivo\s+z/i],
  ],
  Oppo: [
    ["OPPO Reno Series", /^oppo\s+reno/i],
    ["OPPO Find Series", /^oppo\s+find/i],
    ["OPPO A Series", /^oppo\s+a/i],
    ["OPPO F Series", /^oppo\s+f/i],
    ["OPPO K Series", /^oppo\s+k/i],
  ],
  Realme: [
    ["Realme Narzo Series", /^realme\s+narzo/i],
    ["Realme GT Series", /^realme\s+gt/i],
    ["Realme C Series", /^realme\s+c/i],
    ["Realme P Series", /^realme\s+p/i],
    ["Realme X Series", /^realme\s+x/i],
    ["Realme Number Series", /^realme\s+\d/i],
  ],
  Xiaomi: [
    ["Redmi Note Series", /(?:^xiaomi\s+)?redmi\s+note/i],
    ["Redmi A Series", /(?:^xiaomi\s+)?redmi\s+a/i],
    ["Redmi K Series", /(?:^xiaomi\s+)?redmi\s+k/i],
    ["Redmi Number Series", /(?:^xiaomi\s+)?redmi\s+\d/i],
    ["Xiaomi Mi Series", /^xiaomi\s+mi/i],
    ["Xiaomi Number Series", /^xiaomi\s+\d/i],
  ],
  iQOO: [
    ["iQOO Neo Series", /^iqoo\s+neo/i],
    ["iQOO Z Series", /^iqoo\s+z/i],
    ["iQOO Number Series", /^iqoo\s+\d/i],
  ],
  POCO: [
    ["POCO F Series", /^poco\s+f/i],
    ["POCO M Series", /^poco\s+m/i],
    ["POCO X Series", /^poco\s+x/i],
    ["POCO C Series", /^poco\s+c/i],
  ],
  Motorola: [
    ["Moto Edge Series", /^(?:motorola|moto)\s+edge/i],
    ["Moto G Series", /^(?:motorola|moto)\s+g/i],
    ["Moto Razr Series", /^(?:motorola|moto)\s+razr/i],
  ],
  Nothing: [
    ["CMF by Nothing Series", /^cmf\s+by\s+nothing/i],
    ["Nothing Phone Series", /^nothing\s+(?:phone\b|\d)/i],
  ],
  TECNO: [
    ["TECNO Camon Series", /^tecno\s+camon/i],
    ["TECNO Phantom Series", /^tecno\s+phantom/i],
    ["TECNO Pop Series", /^tecno\s+pop/i],
    ["TECNO Pova Series", /^tecno\s+pova/i],
    ["TECNO Spark Series", /^tecno\s+spark/i],
  ],
  Infinix: [
    ["Infinix GT Series", /^infinix\s+gt/i],
    ["Infinix Hot Series", /^infinix\s+hot/i],
    ["Infinix Note Series", /^infinix\s+note/i],
    ["Infinix Zero Series", /^infinix\s+zero/i],
  ],
};

export function deviceSeries(device: Device) {
  const rules = phoneSeriesRules[device.brand] ?? [];
  return rules.find(([, pattern]) => pattern.test(device.name))?.[0] ?? `${device.brand} Series`;
}

export function deviceSeriesOptions(all: Device[], category: string, brand: string) {
  return [
    ...new Set(
      all
        .filter((device) => device.category === category && device.brand === brand)
        .map(deviceSeries),
    ),
  ].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

export function browseDevices(
  all: Device[],
  category: string,
  brand: string,
  query: string,
  sort: string,
  series = allDeviceSeries,
) {
  return all
    .filter(
      (device) =>
        device.category === category &&
        (brand === "All brands" || device.brand === brand) &&
        device.name.toLowerCase().includes(query.trim().toLowerCase()) &&
        (series === allDeviceSeries || deviceSeries(device) === series),
    )
    .sort((a, b) =>
      sort === "high"
        ? b.price - a.price
        : sort === "low"
          ? a.price - b.price
          : sort === "name"
            ? a.name.localeCompare(b.name, "en", { numeric: true })
            : 0,
    );
}
