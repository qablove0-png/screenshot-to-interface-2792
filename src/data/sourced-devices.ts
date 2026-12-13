import type { Device } from "./devices";

// Cashify resale references checked 2026-12-13; not refurbished retail prices.
// Capacity choices verified at https://www.apple.com/iphone-18-pro/specs/.
export const sourcedDevices: Device[] = [
  {
    id: "iphone18pro",
    name: "iPhone 18 Pro",
    brand: "Apple",
    category: "phone",
    price: 124000,
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    storagePriceOffsets: { "256 GB": 0, "512 GB": 3000, "1 TB": 16000, "2 TB": 36000 },
  },
  {
    id: "iphone18promax",
    name: "iPhone 18 Pro Max",
    brand: "Apple",
    category: "phone",
    price: 131000,
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    storagePriceOffsets: { "256 GB": 0, "512 GB": 5000, "1 TB": 13000, "2 TB": 33000 },
  },
];
export const sourcedStorageSpecifications = Object.fromEntries(
  sourcedDevices.map((device) => [
    device.id,
    {
      storage: device.storage,
      sources: [
        "https://www.apple.com/iphone-18-pro/specs/",
        ...device.storage.map(
          (storage) =>
            `https://www.cashify.in/sell-old-mobile-phone/used-apple-${device.id === "iphone18pro" ? "iphone-18-pro" : "iphone-18-pro-max"}-12-gb-${storage.toLowerCase().replace(" ", "-")}`,
        ),
      ],
      evidence:
        "Apple technical specifications and Cashify model-specific resale listings, checked 2026-12-13.",
    },
  ]),
);
