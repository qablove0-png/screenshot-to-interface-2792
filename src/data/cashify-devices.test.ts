import { describe, expect, it } from "vitest";
import { brands, devices, initialCondition, quote } from "./devices";
import { cashifyDevices } from "./sourced-devices";
import { sourcedPictures } from "./sourced-pictures";
import coverage from "./cashify-coverage.json";

describe("Cashify catalogue expansion for existing CellZ brands", () => {
  it("adds 536 unique models only for the existing fourteen brands", () => {
    expect(cashifyDevices).toHaveLength(536);
    expect(coverage.total).toBe(536);
    expect(new Set(cashifyDevices.map((device) => device.brand))).toEqual(new Set(brands));
    expect(new Set(cashifyDevices.map((device) => device.id)).size).toBe(536);
    for (const excluded of ["Lenovo", "Nokia", "Honor", "Asus", "LG"]) {
      expect(devices.some((device) => device.brand === excluded)).toBe(false);
    }
  });

  it("makes every imported model selectable with its own photo and source", () => {
    for (const device of cashifyDevices) {
      expect(devices.some((item) => item.id === device.id), device.name).toBe(true);
      expect(sourcedPictures[device.id], device.name).toMatch(/^\/__l5e\/assets-v1\//);
      expect(coverage.counts[device.brand as keyof typeof coverage.counts]).toBe(
        cashifyDevices.filter((item) => item.brand === device.brand).length,
      );
    }
    expect(coverage.pageFailures).toEqual([]);
    expect(coverage.imageFailures).toEqual([]);
  });

  it("uses Cashify's real iPhone 6 storage values", () => {
    const device = devices.find((item) => item.id === "iphone6");
    if (!device) throw new Error("Missing iPhone 6");
    expect(device.storage).toEqual(["16 GB", "32 GB", "64 GB", "128 GB"]);
    expect(device.storage.map((storage) => quote(device, storage, initialCondition).total)).toEqual([
      5780, 6840, 6860, 7280,
    ]);
  });

  it("consolidates the duplicate Vivo X500 Pro Max listings and their capacities", () => {
    const matches = devices.filter((device) => device.name === "Vivo X500 Pro Max");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.storage).toEqual(["256 GB", "512 GB"]);
  });
});
