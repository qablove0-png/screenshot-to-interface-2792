import { describe, it, expect } from "vitest";
import {
  allDeviceSeries,
  browseDevices,
  cataloguePageSize,
  deviceSeriesOptions,
} from "./catalogue";
import { devices } from "./devices";

describe("Phone catalogue", () => {
  it("filters by company and model search", () => {
    const rows = browseDevices(devices, "phone", "Apple", "iPhone 15", "name");
    expect(rows.some((d) => d.id === "iphone15pro")).toBe(true);
    expect(rows.every((d) => d.brand === "Apple" && d.name.includes("15"))).toBe(true);
  });

  it("browses all companies without excluding Samsung or Apple", () => {
    const rows = browseDevices(devices, "phone", "All brands", "", "name");
    expect(rows.some((d) => d.brand === "Apple")).toBe(true);
    expect(rows.some((d) => d.brand === "Samsung")).toBe(true);
  });

  it("keeps every Samsung model visible until a series is selected", () => {
    const rows = browseDevices(devices, "phone", "Samsung", "", "name", allDeviceSeries);
    expect(rows.some((d) => d.id === "s24ultra")).toBe(true);
    expect(rows.some((d) => d.name === "Galaxy A14")).toBe(true);
    expect(rows.some((d) => d.name === "Galaxy Note 20")).toBe(true);
  });

  it("filters Samsung models into Galaxy S, Note, A, F, M and Z series", () => {
    const expectedPrefixes = {
      "Galaxy S Series": /^galaxy\s*s/i,
      "Galaxy Note Series": /^galaxy\s*note/i,
      "Galaxy A Series": /^galaxy\s*a/i,
      "Galaxy F Series": /^galaxy\s*f/i,
      "Galaxy M Series": /^galaxy\s*m/i,
      "Galaxy Z Series": /^galaxy\s*z/i,
    };
    expect(deviceSeriesOptions(devices, "phone", "Samsung")).toEqual(
      Object.keys(expectedPrefixes).sort((a, b) => a.localeCompare(b, "en", { numeric: true })),
    );
    for (const [series, prefix] of Object.entries(expectedPrefixes)) {
      const rows = browseDevices(devices, "phone", "Samsung", "", "name", series);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.every((device) => prefix.test(device.name))).toBe(true);
    }
  });

  it("groups every Apple generation while keeping all iPhones visible by default", () => {
    const all = browseDevices(devices, "phone", "Apple", "", "name", allDeviceSeries);
    const fifteen = browseDevices(devices, "phone", "Apple", "", "name", "iPhone 15 Series");
    expect(all.some((device) => device.name === "iPhone SE 2nd Generation 2020")).toBe(true);
    expect(fifteen.map((device) => device.name)).toEqual([
      "iPhone 15",
      "iPhone 15 Plus",
      "iPhone 15 Pro",
      "iPhone 15 Pro Max",
    ]);
  });

  it("groups other Android brands into their existing model families", () => {
    const nord = browseDevices(devices, "phone", "OnePlus", "", "name", "OnePlus Nord Series");
    const redmiNote = browseDevices(devices, "phone", "Xiaomi", "", "name", "Redmi Note Series");
    expect(nord.length).toBeGreaterThan(0);
    expect(nord.every((device) => device.name.startsWith("OnePlus Nord"))).toBe(true);
    expect(redmiNote.length).toBeGreaterThan(0);
    expect(redmiNote.every((device) => device.name.includes("Redmi Note"))).toBe(true);
  });

  it("sorts names A–Z and uses 24 models per page", () => {
    const rows = browseDevices(devices, "phone", "All brands", "", "name");
    expect(rows.map((d) => d.name)).toEqual(
      rows.map((d) => d.name).sort((a, b) => a.localeCompare(b, "en", { numeric: true })),
    );
    expect(cataloguePageSize).toBe(24);
  });
});
