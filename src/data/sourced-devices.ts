import type { Device } from "./devices";

// Cashify resale references checked 2026-12-13; not refurbished retail prices.
// Existing catalogue IDs and values are merged separately and never overridden.
type SourcedEntry = { device: Device; sources: string[]; evidence: string };
const iphoneEntries: SourcedEntry[] = [
  {
    "device": {
      "id": "iphone18pro",
      "name": "iPhone 18 Pro",
      "brand": "Apple",
      "category": "phone",
      "price": 124000,
      "storage": [
        "256 GB",
        "512 GB",
        "1 TB",
        "2 TB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3000,
        "1 TB": 16000,
        "2 TB": 36000
      }
    },
    "sources": [
      "https://www.apple.com/iphone-18-pro/specs/",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-12-gb-1-tb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-12-gb-2-tb"
    ],
    "evidence": "Apple technical specifications and Cashify model-specific resale listings, checked 2026-12-13."
  },
  {
    "device": {
      "id": "iphone18promax",
      "name": "iPhone 18 Pro Max",
      "brand": "Apple",
      "category": "phone",
      "price": 131000,
      "storage": [
        "256 GB",
        "512 GB",
        "1 TB",
        "2 TB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 5000,
        "1 TB": 13000,
        "2 TB": 33000
      }
    },
    "sources": [
      "https://www.apple.com/iphone-18-pro/specs/",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-max-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-max-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-max-12-gb-1-tb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-18-pro-max-12-gb-2-tb"
    ],
    "evidence": "Apple technical specifications and Cashify model-specific resale listings, checked 2026-12-13."
  }];
const cashifyEntries: SourcedEntry[] = [
  {
    "device": {
      "id": "iphone6",
      "name": "iPhone 6",
      "brand": "Apple",
      "category": "phone",
      "price": 5780,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 1060,
        "64 GB": 1080,
        "128 GB": 1500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iphone-6",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-1-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-1-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-1-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-1-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iphone6plus",
      "name": "iPhone 6 Plus",
      "brand": "Apple",
      "category": "phone",
      "price": 7220,
      "storage": [
        "16 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "64 GB": 1240,
        "128 GB": 2560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iphone-6-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-plus-1-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-plus-1-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-6-plus-1-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iphonese1stgeneration",
      "name": "iPhone SE 1st Generation",
      "brand": "Apple",
      "category": "phone",
      "price": 5060,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 800,
        "64 GB": 1330,
        "128 GB": 1520
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-se",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-se-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-se-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-se-2-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-se-2-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iphone17e",
      "name": "iPhone 17e",
      "brand": "Apple",
      "category": "phone",
      "price": 44180,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 6550
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-17e",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-17e-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-17e-8-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iphoneduo",
      "name": "iPhone Duo",
      "brand": "Apple",
      "category": "phone",
      "price": 198550,
      "storage": [
        "256 GB",
        "512 GB",
        "1 TB",
        "2 TB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 16150,
        "1 TB": 61450,
        "2 TB": 85500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-duo",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-duo-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-duo-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-duo-12-gb-1-tb",
      "https://www.cashify.in/sell-old-mobile-phone/used-apple-iphone-duo-12-gb-2-tb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote6pro",
      "name": "Xiaomi Redmi Note 6 Pro",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6420,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-6-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-6-pro-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-6-pro-6-gb-64gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi6",
      "name": "Xiaomi Redmi 6",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4270,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 360
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi6pro",
      "name": "Xiaomi Redmi 6 pro",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5080,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6-pro-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi6a",
      "name": "Xiaomi Redmi 6A",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4010,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 70
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6a",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6a-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-6a-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmiy2",
      "name": "Xiaomi Redmi Y2",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4960,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 310
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y2",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y2-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y2-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi5",
      "name": "Xiaomi Redmi 5",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 3920,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 230,
        "64 GB": 900
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-redmi-5",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-5-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-5-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-5-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote5pro",
      "name": "Xiaomi Redmi Note 5 Pro",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6100,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-redmi-note-5-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-5-pro-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-5-pro-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote5",
      "name": "Xiaomi Redmi Note 5",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5130,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 210
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-redmi-note-5",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-5-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-5-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi5a",
      "name": "Xiaomi Redmi 5A",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 3200,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 280
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-redmi-5a",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-5a-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-5a-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmiy1",
      "name": "Xiaomi Redmi Y1",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4260,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 60
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-redmi-y1",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y1-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y1-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "redmiy1lite",
      "name": "Redmi Y1 Lite",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 1050,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y1-lite-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "mimix2",
      "name": "Mi Mix 2",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6500,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-mix-2-6-gb-128-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "xiaomimimax2",
      "name": "Xiaomi Mi Max 2",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5080,
      "storage": [
        "32 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 460,
        "128 GB": 790
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-mi-max-2",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-max-2-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-max-2-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-max-2-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmigo",
      "name": "Xiaomi Redmi Go",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 2380,
      "storage": [
        "8 GB",
        "16 GB"
      ],
      "storagePriceOffsets": {
        "8 GB": 0,
        "16 GB": 730
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-go",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-go-1-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-go-1-gb-8-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi7",
      "name": "Xiaomi Redmi 7",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4760,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 750,
        "64 GB": 1130
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmiy3",
      "name": "Xiaomi Redmi Y3",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6220,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 650
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y3",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y3-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-y3-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiblackshark2",
      "name": "Xiaomi Black Shark 2",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 14380,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1460
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-black-shark-2",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-black-shark-2-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-black-shark-2-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi7a",
      "name": "Xiaomi Redmi 7A",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4120,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7a",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7a-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7a-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-7a-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi8a",
      "name": "Xiaomi Redmi 8A",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 3850,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "redmi8",
      "name": "Redmi 8",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 3480,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi8adual",
      "name": "Xiaomi Redmi 8A Dual",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5420,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-dual",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-dual-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-dual-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-8a-dual-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9prime",
      "name": "Xiaomi Redmi 9 Prime",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6260,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 530
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-prime",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-prime-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-prime-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9",
      "name": "Xiaomi Redmi 9",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5400,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9a",
      "name": "Xiaomi Redmi 9A",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4280,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9a",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9a-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9a-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9i",
      "name": "Xiaomi Redmi 9i",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 5410,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9i",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9i-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9i-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9power",
      "name": "Xiaomi Redmi 9 Power",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6530,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 350
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-power",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-power-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-power-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-power-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomimi11xpro",
      "name": "Xiaomi Mi 11X Pro",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 20350,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1370
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x-pro-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x-pro-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomimi11x",
      "name": "Xiaomi Mi 11X",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 13960,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11x-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomimi11lite",
      "name": "Xiaomi Mi 11 Lite",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 12080,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11-lite",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11-lite-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11-lite-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomi11litene5g",
      "name": "Xiaomi 11 Lite NE 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 15680,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11-lite-ne-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11-lite-ne-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11-lite-ne-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi9activ",
      "name": "Xiaomi Redmi 9 Activ",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 3020,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 200
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-activ",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-activ-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-9-activ-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomi11i5g",
      "name": "Xiaomi 11i 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 7840,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11i",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11i-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11i-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomi11tpro5g",
      "name": "Xiaomi 11T Pro 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 8360,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 350
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-mi-11t-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11t-pro-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11t-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-11t-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmia3",
      "name": "Xiaomi Redmi A3",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4190,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 370
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a3",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a3-3-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a3-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a3-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmia5",
      "name": "Xiaomi Redmi A5",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 4610,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a5",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a5-3-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a5-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "15",
      "name": "15",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 37000,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-15-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi15c5g",
      "name": "Xiaomi Redmi 15C 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 8930,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15c-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15c-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15c-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15c-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote155g",
      "name": "Xiaomi Redmi Note 15 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 15840,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote15pro5g",
      "name": "Xiaomi Redmi Note 15 Pro 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 20900,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote15proplus5g",
      "name": "Xiaomi Redmi Note 15 Pro Plus 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 24460,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3090
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-plus-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-plus-5g-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-pro-plus-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "17ultra",
      "name": "17 Ultra",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 73500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17-ultra-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomi17",
      "name": "Xiaomi 17",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 47500,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3330
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi15a5g",
      "name": "Xiaomi Redmi 15A 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 9310,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15a-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15a-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15a-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-15a-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote15se5g",
      "name": "Xiaomi Redmi Note 15 SE 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 15300,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-se-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-se-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-se-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-15-se-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmia7pro5g",
      "name": "Xiaomi Redmi A7 Pro 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 8030,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a7-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a7-pro-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a7-pro-5g-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomi17t",
      "name": "Xiaomi 17T",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 33250,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3800
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17t",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17t-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-17t-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "redmia7",
      "name": "Redmi A7",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 6970,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a7-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "redmia7pro",
      "name": "Redmi A7 Pro",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 7930,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-a7-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmiturbo5",
      "name": "Xiaomi Redmi Turbo 5",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 24230,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-turbo-5",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-turbo-5-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-turbo-5-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote175g",
      "name": "Xiaomi Redmi Note 17 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 18240,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote17pro5g",
      "name": "Xiaomi Redmi Note 17 Pro 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 23470,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredminote17promax5g",
      "name": "Xiaomi Redmi Note 17 Pro Max 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 30400,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-max-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-max-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-note-17-pro-max-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "xiaomiredmi175g",
      "name": "Xiaomi Redmi 17 5G",
      "brand": "Xiaomi",
      "category": "phone",
      "price": 15200,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-17-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-17-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-redmi-17-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya03s",
      "name": "Galaxy A03s",
      "brand": "Samsung",
      "category": "phone",
      "price": 6860,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 520
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a03s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a03s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a03s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya10",
      "name": "Galaxy A10",
      "brand": "Samsung",
      "category": "phone",
      "price": 1950,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a10-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya10s",
      "name": "Galaxy A10s",
      "brand": "Samsung",
      "category": "phone",
      "price": 5300,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a10s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a10s-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a10s-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya20",
      "name": "Galaxy A20",
      "brand": "Samsung",
      "category": "phone",
      "price": 2750,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a20-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya20s",
      "name": "Galaxy A20s",
      "brand": "Samsung",
      "category": "phone",
      "price": 6330,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 690
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a20s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a20s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a20s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya22",
      "name": "Galaxy A22",
      "brand": "Samsung",
      "category": "phone",
      "price": 9780,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a22",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a22-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a22-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya30",
      "name": "Galaxy A30",
      "brand": "Samsung",
      "category": "phone",
      "price": 7500,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a30-4-gb-64-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "galaxya30s",
      "name": "Galaxy A30s",
      "brand": "Samsung",
      "category": "phone",
      "price": 5360,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a30s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a30s-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a30s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya52017",
      "name": "Galaxy A5 2017",
      "brand": "Samsung",
      "category": "phone",
      "price": 1070,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a5-2017-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya50",
      "name": "Galaxy A50",
      "brand": "Samsung",
      "category": "phone",
      "price": 6430,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1660
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya50s",
      "name": "Galaxy A50s",
      "brand": "Samsung",
      "category": "phone",
      "price": 6050,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50s-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a50s-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya52",
      "name": "Galaxy A52",
      "brand": "Samsung",
      "category": "phone",
      "price": 14530,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a52",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a52-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a522-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya6",
      "name": "Galaxy A6",
      "brand": "Samsung",
      "category": "phone",
      "price": 5000,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 550
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya6plus",
      "name": "Galaxy A6 Plus",
      "brand": "Samsung",
      "category": "phone",
      "price": 5370,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-plus-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-plus-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a6-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya72017",
      "name": "Galaxy A7 (2017)",
      "brand": "Samsung",
      "category": "phone",
      "price": 1360,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a7-2017-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya72018",
      "name": "Galaxy A7 (2018)",
      "brand": "Samsung",
      "category": "phone",
      "price": 6000,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": -4110
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a7-2018",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a7-2018-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a7-2018-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a7-2018-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya70",
      "name": "Galaxy A70",
      "brand": "Samsung",
      "category": "phone",
      "price": 4340,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a70-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya70s",
      "name": "Galaxy A70s",
      "brand": "Samsung",
      "category": "phone",
      "price": 10160,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a70s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a70s-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a70s-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya8plus",
      "name": "Galaxy A8 Plus",
      "brand": "Samsung",
      "category": "phone",
      "price": 2290,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a8-plus-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya8star",
      "name": "Galaxy A8 Star",
      "brand": "Samsung",
      "category": "phone",
      "price": 1770,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a8-star-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya80",
      "name": "Galaxy A80",
      "brand": "Samsung",
      "category": "phone",
      "price": 4930,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a80-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya92018",
      "name": "Galaxy A9 2018",
      "brand": "Samsung",
      "category": "phone",
      "price": 8760,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a9-2018",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a9-2018-6-gb-128-GB",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a9-2018-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya9pro",
      "name": "Galaxy A9 Pro",
      "brand": "Samsung",
      "category": "phone",
      "price": 1360,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a9-pro-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyc5pro",
      "name": "Galaxy C5 Pro",
      "brand": "Samsung",
      "category": "phone",
      "price": 2030,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-c5-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyc7pro",
      "name": "Galaxy C7 Pro",
      "brand": "Samsung",
      "category": "phone",
      "price": 2100,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-c7-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyc9pro",
      "name": "Galaxy C9 Pro",
      "brand": "Samsung",
      "category": "phone",
      "price": 2140,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-c9-pro-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf02s",
      "name": "Galaxy F02s",
      "brand": "Samsung",
      "category": "phone",
      "price": 5500,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 540
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f02s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f02s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f02s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf12",
      "name": "Galaxy F12",
      "brand": "Samsung",
      "category": "phone",
      "price": 5670,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 510
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f12",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f12-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f12-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyfold",
      "name": "Galaxy Fold",
      "brand": "Samsung",
      "category": "phone",
      "price": 12470,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-fold-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj6",
      "name": "Galaxy J6",
      "brand": "Samsung",
      "category": "phone",
      "price": 4170,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j6",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j6-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j6-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj6plus",
      "name": "Galaxy J6 Plus",
      "brand": "Samsung",
      "category": "phone",
      "price": 1880,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j6-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj7duo",
      "name": "Galaxy J7 Duo",
      "brand": "Samsung",
      "category": "phone",
      "price": 1360,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-duo-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj7max",
      "name": "Galaxy J7 Max",
      "brand": "Samsung",
      "category": "phone",
      "price": 1430,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-max-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj7nxt",
      "name": "Galaxy J7 Nxt",
      "brand": "Samsung",
      "category": "phone",
      "price": 3520,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 230
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-nxt",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-nxt-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-nxt-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj7pro",
      "name": "Galaxy J7 Pro",
      "brand": "Samsung",
      "category": "phone",
      "price": 3560,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 410
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-pro-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j7-pro-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyj8",
      "name": "Galaxy J8",
      "brand": "Samsung",
      "category": "phone",
      "price": 2160,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-j8-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym01",
      "name": "Galaxy M01",
      "brand": "Samsung",
      "category": "phone",
      "price": 2290,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m01-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym01core",
      "name": "Galaxy M01 Core",
      "brand": "Samsung",
      "category": "phone",
      "price": 2860,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 110
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m01-core",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m01-core-1-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m01-core-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym01s",
      "name": "Galaxy M01s",
      "brand": "Samsung",
      "category": "phone",
      "price": 2140,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m01s-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym02",
      "name": "Galaxy M02",
      "brand": "Samsung",
      "category": "phone",
      "price": 4130,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym02s",
      "name": "Galaxy M02s",
      "brand": "Samsung",
      "category": "phone",
      "price": 5070,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 550
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m02s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym10s",
      "name": "Galaxy M10s",
      "brand": "Samsung",
      "category": "phone",
      "price": 2390,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m10s-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym11",
      "name": "Galaxy M11",
      "brand": "Samsung",
      "category": "phone",
      "price": 4920,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 210
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m11",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m11-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m11-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym20",
      "name": "Galaxy M20",
      "brand": "Samsung",
      "category": "phone",
      "price": 4800,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 880
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m20",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m20-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m20-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym21",
      "name": "Galaxy M21",
      "brand": "Samsung",
      "category": "phone",
      "price": 6230,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 820
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym212021edition",
      "name": "Galaxy M21 2021 Edition",
      "brand": "Samsung",
      "category": "phone",
      "price": 7370,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1120
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21-2021-edition",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21-2021-edition-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m21-2021-edition-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym30",
      "name": "Galaxy M30",
      "brand": "Samsung",
      "category": "phone",
      "price": 5440,
      "storage": [
        "32 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 370,
        "128 GB": 1200
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym30s",
      "name": "Galaxy M30s",
      "brand": "Samsung",
      "category": "phone",
      "price": 5640,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 520
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30s-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30s-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m30s-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym31",
      "name": "Galaxy M31",
      "brand": "Samsung",
      "category": "phone",
      "price": 6210,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1040
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym31s",
      "name": "Galaxy M31s",
      "brand": "Samsung",
      "category": "phone",
      "price": 8230,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31s",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31s-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m31s-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym32",
      "name": "Galaxy M32",
      "brand": "Samsung",
      "category": "phone",
      "price": 5650,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1240
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m32",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m32-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m32-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym40",
      "name": "Galaxy M40",
      "brand": "Samsung",
      "category": "phone",
      "price": 3430,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m40-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxynote8",
      "name": "Galaxy Note 8",
      "brand": "Samsung",
      "category": "phone",
      "price": 12890,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 2130,
        "256 GB": 4060
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-p-samsung-galaxy-note-8",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-note-8-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-note-8-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-note-8-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxynote9",
      "name": "Galaxy Note 9",
      "brand": "Samsung",
      "category": "phone",
      "price": 16640,
      "storage": [
        "128 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "512 GB": 2760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-p-samsung-galaxy-note-9",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-note-9-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-note-9-8-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyonmax",
      "name": "Galaxy On Max",
      "brand": "Samsung",
      "category": "phone",
      "price": 1470,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on-max-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyon6",
      "name": "Galaxy On6",
      "brand": "Samsung",
      "category": "phone",
      "price": 1050,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on6-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyon7prime",
      "name": "Galaxy On7 Prime",
      "brand": "Samsung",
      "category": "phone",
      "price": 4360,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 240
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on7-prime",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on7-prime-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on7-prime-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyon82018",
      "name": "Galaxy On8 (2018)",
      "brand": "Samsung",
      "category": "phone",
      "price": 1700,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-on8-2018-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxys8",
      "name": "Galaxy S8",
      "brand": "Samsung",
      "category": "phone",
      "price": 3330,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s8-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxys8plus",
      "name": "Galaxy S8 Plus",
      "brand": "Samsung",
      "category": "phone",
      "price": 11270,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1490
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s8-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s8-plus-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s8-plus-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxys23plus5g",
      "name": "Galaxy S23 Plus 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 23800,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 610
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s23-plus-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s23-plus-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s23-plus-5g-8-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya555g",
      "name": "Galaxy A55 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 15990,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 660
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a55",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a55-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a55-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a55-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym144g",
      "name": "Galaxy M14 4G",
      "brand": "Samsung",
      "category": "phone",
      "price": 5210,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 610
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m14-4g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m14-4g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m14-4g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf14",
      "name": "Galaxy F14",
      "brand": "Samsung",
      "category": "phone",
      "price": 5210,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f14-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya565g",
      "name": "Galaxy A56 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 21380,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1840
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a56",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a56-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a56-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a56-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyzflip7",
      "name": "Galaxy Z Flip 7",
      "brand": "Samsung",
      "category": "phone",
      "price": 49400,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-7",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-7-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-7-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyzflip7fe5g",
      "name": "Galaxy Z Flip7 FE 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 45700,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 950
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-7-fe",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip7-fe-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip7-fe-5g-8-GB-256-GB"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym155gprimeedition",
      "name": "Galaxy M15 5G Prime Edition",
      "brand": "Samsung",
      "category": "phone",
      "price": 13000,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m15-5g-prime-edition",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m15-5g-prime-edition-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m15-5g-prime-edition-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m15-5g-prime-edition-8-gb-128-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "galaxym07",
      "name": "Galaxy M07",
      "brand": "Samsung",
      "category": "phone",
      "price": 4820,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m07-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf07",
      "name": "Galaxy F07",
      "brand": "Samsung",
      "category": "phone",
      "price": 5450,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f07-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxys26plus",
      "name": "Galaxy S26 Plus",
      "brand": "Samsung",
      "category": "phone",
      "price": 57760,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 7320
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s26-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s26-plus-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s26-plus-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya075g",
      "name": "Galaxy A07 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 9680,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a07-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a07-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a07-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf70e5g",
      "name": "Galaxy F70e 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 8590,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70e-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70e-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70e-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya575g",
      "name": "Galaxy A57 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 30690,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a57-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a57-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a57-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya375g",
      "name": "Galaxy A37 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 22260,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 3390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a37-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a37-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a37-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a37-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym17e5g",
      "name": "Galaxy M17e 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 9120,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m17e-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m17e-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m17e-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxym475g",
      "name": "Galaxy M47 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 16630,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 6170
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m47-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m47-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m47-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-m47-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxya275g",
      "name": "Galaxy A27 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 19950,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 5230
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a27-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a27-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a27-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-a27-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyzflip8",
      "name": "Galaxy Z Flip 8",
      "brand": "Samsung",
      "category": "phone",
      "price": 64600,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 8080
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-8",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-8-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-z-flip-8-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxyf70pro5g",
      "name": "Galaxy F70 Pro 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 16910,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 6370
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70-pro-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-f70-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "galaxys26fe5g",
      "name": "Galaxy S26 FE 5G",
      "brand": "Samsung",
      "category": "phone",
      "price": 51000,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-samsung-galaxy-s26-fe-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy83pro",
      "name": "Vivo Y83 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 2640,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y83-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivonex",
      "name": "Vivo NEX",
      "brand": "Vivo",
      "category": "phone",
      "price": 4440,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-nex-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy71i",
      "name": "Vivo Y71i",
      "brand": "Vivo",
      "category": "phone",
      "price": 1280,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y71i-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy81",
      "name": "Vivo Y81",
      "brand": "Vivo",
      "category": "phone",
      "price": 5280,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y81",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y81-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y81-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy83",
      "name": "Vivo Y83",
      "brand": "Vivo",
      "category": "phone",
      "price": 2240,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y83-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov9youth",
      "name": "Vivo V9 Youth",
      "brand": "Vivo",
      "category": "phone",
      "price": 2210,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v9-youth-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy71",
      "name": "Vivo Y71",
      "brand": "Vivo",
      "category": "phone",
      "price": 4040,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 650
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y71",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y71-3-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y71-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y71-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy53i",
      "name": "Vivo Y53i",
      "brand": "Vivo",
      "category": "phone",
      "price": 960,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y53i-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox21",
      "name": "Vivo X21",
      "brand": "Vivo",
      "category": "phone",
      "price": 3620,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x21-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov9",
      "name": "Vivo V9",
      "brand": "Vivo",
      "category": "phone",
      "price": 2750,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v9-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov7",
      "name": "Vivo V7",
      "brand": "Vivo",
      "category": "phone",
      "price": 2070,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v7-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov7plus",
      "name": "Vivo V7 Plus",
      "brand": "Vivo",
      "category": "phone",
      "price": 2140,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v7-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy69",
      "name": "Vivo Y69",
      "brand": "Vivo",
      "category": "phone",
      "price": 1520,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y69-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox9",
      "name": "Vivo X9",
      "brand": "Vivo",
      "category": "phone",
      "price": 4850,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 280
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x9",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x9-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x9-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox9s",
      "name": "Vivo X9s",
      "brand": "Vivo",
      "category": "phone",
      "price": 2310,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x9s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox9splus",
      "name": "Vivo X9s Plus",
      "brand": "Vivo",
      "category": "phone",
      "price": 2540,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x9s-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy55s",
      "name": "Vivo Y55s",
      "brand": "Vivo",
      "category": "phone",
      "price": 1040,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y55s-3-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy66",
      "name": "Vivo Y66",
      "brand": "Vivo",
      "category": "phone",
      "price": 1480,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y66-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov5plus",
      "name": "Vivo V5 Plus",
      "brand": "Vivo",
      "category": "phone",
      "price": 4940,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 640
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v5-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v5-plus-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v5-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov5",
      "name": "Vivo V5",
      "brand": "Vivo",
      "category": "phone",
      "price": 1550,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v5-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy95",
      "name": "Vivo Y95",
      "brand": "Vivo",
      "category": "phone",
      "price": 3080,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y95-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy93",
      "name": "Vivo Y93",
      "brand": "Vivo",
      "category": "phone",
      "price": 6100,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": -270
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y93",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y93-3-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y93-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy81i",
      "name": "Vivo Y81i",
      "brand": "Vivo",
      "category": "phone",
      "price": 1280,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y81i-2-gb-16gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoz10",
      "name": "Vivo Z10",
      "brand": "Vivo",
      "category": "phone",
      "price": 2480,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-z10-4-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy91",
      "name": "Vivo Y91",
      "brand": "Vivo",
      "category": "phone",
      "price": 5040,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy91i",
      "name": "Vivo Y91i",
      "brand": "Vivo",
      "category": "phone",
      "price": 4540,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91i",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91i-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91i-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y91i-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy17",
      "name": "Vivo Y17",
      "brand": "Vivo",
      "category": "phone",
      "price": 4920,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y17-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy152019",
      "name": "Vivo Y15 2019",
      "brand": "Vivo",
      "category": "phone",
      "price": 3820,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y15-2019-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy90",
      "name": "Vivo Y90",
      "brand": "Vivo",
      "category": "phone",
      "price": 2120,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y90-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy19",
      "name": "Vivo Y19",
      "brand": "Vivo",
      "category": "phone",
      "price": 4480,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy112019",
      "name": "Vivo Y11 2019",
      "brand": "Vivo",
      "category": "phone",
      "price": 2860,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y11-2019-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy1s",
      "name": "Vivo Y1s",
      "brand": "Vivo",
      "category": "phone",
      "price": 4700,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y1s",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y1s-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y1s-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy3s2021",
      "name": "Vivo Y3s 2021",
      "brand": "Vivo",
      "category": "phone",
      "price": 2920,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y3s-2021-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot1",
      "name": "Vivo T1",
      "brand": "Vivo",
      "category": "phone",
      "price": 5450,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1-44w",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot1x",
      "name": "Vivo T1x",
      "brand": "Vivo",
      "category": "phone",
      "price": 4440,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 430
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1x-4g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1x-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1x-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t1x-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov27",
      "name": "Vivo V27",
      "brand": "Vivo",
      "category": "phone",
      "price": 15020,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1930
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v27",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v27-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v27-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox90",
      "name": "Vivo X90",
      "brand": "Vivo",
      "category": "phone",
      "price": 21660,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x90-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x90-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x90-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov29e",
      "name": "Vivo V29e",
      "brand": "Vivo",
      "category": "phone",
      "price": 14970,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 690
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29e",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29e-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29e-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov29",
      "name": "Vivo V29",
      "brand": "Vivo",
      "category": "phone",
      "price": 16170,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 510
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov29pro",
      "name": "Vivo V29 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 18230,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29-pro-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v29-pro-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy285g",
      "name": "Vivo Y28 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 8820,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y28-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y28-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y28-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y28-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov30",
      "name": "Vivo V30",
      "brand": "Vivo",
      "category": "phone",
      "price": 18340,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 630
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov30pro",
      "name": "Vivo V30 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 20440,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 790
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-pro-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30-pro-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov30e",
      "name": "Vivo V30e",
      "brand": "Vivo",
      "category": "phone",
      "price": 16500,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30e",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30e-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v30e-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy18",
      "name": "Vivo Y18",
      "brand": "Vivo",
      "category": "phone",
      "price": 4930,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 210
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy18e",
      "name": "Vivo Y18e",
      "brand": "Vivo",
      "category": "phone",
      "price": 5040,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18e-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoxfold3pro",
      "name": "Vivo X Fold 3 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 58410,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x-fold-3-pro-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy18i",
      "name": "Vivo Y18i",
      "brand": "Vivo",
      "category": "phone",
      "price": 5000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18i-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov40",
      "name": "Vivo V40",
      "brand": "Vivo",
      "category": "phone",
      "price": 19360,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1590,
        "512 GB": 1960
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov40pro",
      "name": "Vivo V40 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 23740,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 1210
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-pro-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40-pro-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov40e",
      "name": "Vivo V40e",
      "brand": "Vivo",
      "category": "phone",
      "price": 17550,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 510
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40e",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40e-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v40e-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov50elite",
      "name": "Vivo V50 Elite",
      "brand": "Vivo",
      "category": "phone",
      "price": 7500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50-elite-12-gb-512-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "vivoxfold6",
      "name": "Vivo X Fold 6",
      "brand": "Vivo",
      "category": "phone",
      "price": 8500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x-fold-6-12-gb-512-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "vivox500",
      "name": "Vivo X500",
      "brand": "Vivo",
      "category": "phone",
      "price": 7500,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x500-12-gb-256-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "vivox500pro",
      "name": "Vivo X500 Pro",
      "brand": "Vivo",
      "category": "phone",
      "price": 7500,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x500-pro-12-gb-256-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "vivoy18t",
      "name": "Vivo Y18T",
      "brand": "Vivo",
      "category": "phone",
      "price": 5250,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y18t-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov50",
      "name": "Vivo V50",
      "brand": "Vivo",
      "category": "phone",
      "price": 20240,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1610,
        "512 GB": 2370
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov50e",
      "name": "Vivo V50e",
      "brand": "Vivo",
      "category": "phone",
      "price": 18230,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 770
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50e",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50e-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v50e-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy19e",
      "name": "Vivo Y19e",
      "brand": "Vivo",
      "category": "phone",
      "price": 5320,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19e-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov60",
      "name": "Vivo V60",
      "brand": "Vivo",
      "category": "phone",
      "price": 22140,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1140,
        "512 GB": 4940
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoxfold5",
      "name": "Vivo X Fold 5",
      "brand": "Vivo",
      "category": "phone",
      "price": 78200,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x-fold-5-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov60e",
      "name": "Vivo V60e",
      "brand": "Vivo",
      "category": "phone",
      "price": 19290,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2360
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60e",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60e-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60e-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v60e-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy19s5g",
      "name": "Vivo Y19s 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 7770,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 680
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19s-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19s-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19s-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y19s-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox300",
      "name": "Vivo X300",
      "brand": "Vivo",
      "category": "phone",
      "price": 42940,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 480
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox200t",
      "name": "Vivo X200T",
      "brand": "Vivo",
      "category": "phone",
      "price": 35530,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 2660
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x200t",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x200t-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x200t-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy51pro5g",
      "name": "Vivo Y51 Pro 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 16150,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2450
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y51-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y51-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y51-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov70fe",
      "name": "Vivo V70 FE",
      "brand": "Vivo",
      "category": "phone",
      "price": 24990,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1610
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v70-fe",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v70-fe-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v70-fe-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v70-fe-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot5x5g",
      "name": "Vivo T5x 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 13400,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2850
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5x-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5x-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy215g",
      "name": "Vivo Y21 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 11720,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y21-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y21-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y21-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y21-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox300fe",
      "name": "Vivo X300 FE",
      "brand": "Vivo",
      "category": "phone",
      "price": 43320,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 8220
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-fe",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-fe-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-fe-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-fe-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox300ultra",
      "name": "Vivo X300 Ultra",
      "brand": "Vivo",
      "category": "phone",
      "price": 76500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x300-ultra-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivoy05",
      "name": "Vivo Y05",
      "brand": "Vivo",
      "category": "phone",
      "price": 8640,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-y05-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot5pro5g",
      "name": "Vivo T5 Pro 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 17580,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 3130
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-pro-5G",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-pro-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-pro-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-pro-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot5lite5g",
      "name": "Vivo T5 Lite 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 11400,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 870,
        "256 GB": 3710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-lite-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-lite-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-lite-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-lite-5g-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivos2",
      "name": "Vivo S2",
      "brand": "Vivo",
      "category": "phone",
      "price": 23280,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2850
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-s2",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-s2-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-s2-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivot55g",
      "name": "Vivo T5 5G",
      "brand": "Vivo",
      "category": "phone",
      "price": 21850,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 5510
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-t5-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivov80",
      "name": "Vivo V80",
      "brand": "Vivo",
      "category": "phone",
      "price": 36100,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 4750,
        "512 GB": 11400
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v80",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v80-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v80-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-v80-8-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "vivox500promax",
      "name": "Vivo X500 Pro Max",
      "brand": "Vivo",
      "category": "phone",
      "price": 7500,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x500-pro-max-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x500-pro-max-12-gb-256-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "vivox500promaxphotographerkit",
      "name": "Vivo X500 Pro Max Photographer Kit",
      "brand": "Vivo",
      "category": "phone",
      "price": 8500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-vivo-x500-pro-max-photographer-kit-12-gb-512-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "oneplus6",
      "name": "OnePlus 6",
      "brand": "OnePlus",
      "category": "phone",
      "price": 12150,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 760,
        "256 GB": 1780
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-6",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-6-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-6-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-6-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus5t",
      "name": "OnePlus 5T",
      "brand": "OnePlus",
      "category": "phone",
      "price": 8770,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1710
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5t",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5t-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5t-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus5",
      "name": "OnePlus 5",
      "brand": "OnePlus",
      "category": "phone",
      "price": 8200,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 990
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-5-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus3t",
      "name": "OnePlus 3T",
      "brand": "OnePlus",
      "category": "phone",
      "price": 6320,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 440
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-3t",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-3t-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-3t-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus3",
      "name": "OnePlus 3",
      "brand": "OnePlus",
      "category": "phone",
      "price": 1620,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-3-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus6tmclaren",
      "name": "OnePlus 6T McLaren",
      "brand": "OnePlus",
      "category": "phone",
      "price": 5600,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-6t-mclaren-10-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus7tpromclarenedition",
      "name": "OnePlus 7T Pro McLaren Edition",
      "brand": "OnePlus",
      "category": "phone",
      "price": 9040,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-7tpro-mclaren-edition-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnord",
      "name": "OnePlus Nord",
      "brand": "OnePlus",
      "category": "phone",
      "price": 15900,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 2910,
        "256 GB": 4050
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplus12r",
      "name": "OnePlus 12R",
      "brand": "OnePlus",
      "category": "phone",
      "price": 24080,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1260
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-12r",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-12r-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-12r-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-12r-16-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnord5",
      "name": "OnePlus Nord 5",
      "brand": "OnePlus",
      "category": "phone",
      "price": 23310,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 440
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-5",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-5-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-5-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-5-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnordce5",
      "name": "OnePlus Nord CE 5",
      "brand": "OnePlus",
      "category": "phone",
      "price": 17960,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-5-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-5-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-5-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-5-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnord65g",
      "name": "OnePlus Nord 6 5G",
      "brand": "OnePlus",
      "category": "phone",
      "price": 25940,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-6-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-6-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-6-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnordce65g",
      "name": "OnePlus Nord CE 6 5G",
      "brand": "OnePlus",
      "category": "phone",
      "price": 21610,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 240
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusnordce6lite5g",
      "name": "OnePlus Nord CE 6 Lite 5G",
      "brand": "OnePlus",
      "category": "phone",
      "price": 15390,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-lite-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-lite-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-nord-ce-6-lite-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusn6",
      "name": "OnePlus N6",
      "brand": "OnePlus",
      "category": "phone",
      "price": 15150,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusn6x",
      "name": "Oneplus N6x",
      "brand": "OnePlus",
      "category": "phone",
      "price": 12190,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1050
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6x-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6x-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneplusn6lite",
      "name": "OnePlus N6 Lite",
      "brand": "OnePlus",
      "category": "phone",
      "price": 11000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oneplus-n6-lite-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa7",
      "name": "OPPO A7",
      "brand": "Oppo",
      "category": "phone",
      "price": 6390,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a7",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a7-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a7-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof9pro",
      "name": "OPPO F9 Pro",
      "brand": "Oppo",
      "category": "phone",
      "price": 7520,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f9-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f9-pro-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f9-pro-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof9",
      "name": "OPPO F9",
      "brand": "Oppo",
      "category": "phone",
      "price": 2620,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f9-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa3s",
      "name": "OPPO A3s",
      "brand": "Oppo",
      "category": "phone",
      "price": 4910,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 230,
        "64 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3s",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3s-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx",
      "name": "OPPO Find X",
      "brand": "Oppo",
      "category": "phone",
      "price": 6810,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa5",
      "name": "OPPO A5",
      "brand": "Oppo",
      "category": "phone",
      "price": 5940,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 300
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof7",
      "name": "OPPO F7",
      "brand": "Oppo",
      "category": "phone",
      "price": 6680,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 580
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f7",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f7-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f7-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa83",
      "name": "OPPO A83",
      "brand": "Oppo",
      "category": "phone",
      "price": 3890,
      "storage": [
        "16 GB",
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 930,
        "64 GB": 1040
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a83",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a83-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a83-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a83-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof5youth",
      "name": "OPPO F5 Youth",
      "brand": "Oppo",
      "category": "phone",
      "price": 1620,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f5-youth-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof5",
      "name": "OPPO F5",
      "brand": "Oppo",
      "category": "phone",
      "price": 5350,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 770
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f5",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f5-4-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f5-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppor11",
      "name": "OPPO R11",
      "brand": "Oppo",
      "category": "phone",
      "price": 2180,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-r11-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa77",
      "name": "OPPO A77",
      "brand": "Oppo",
      "category": "phone",
      "price": 1430,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a77-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof3",
      "name": "OPPO F3",
      "brand": "Oppo",
      "category": "phone",
      "price": 1430,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f3-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof3plus",
      "name": "OPPO F3 Plus",
      "brand": "Oppo",
      "category": "phone",
      "price": 5240,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f3-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f3-plus-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f3-plus-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa57",
      "name": "OPPO A57",
      "brand": "Oppo",
      "category": "phone",
      "price": 1510,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a57-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof1s",
      "name": "OPPO F1s",
      "brand": "Oppo",
      "category": "phone",
      "price": 4270,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f1s",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f1s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f1s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof1plus",
      "name": "OPPO F1 Plus",
      "brand": "Oppo",
      "category": "phone",
      "price": 1260,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f1-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppor17",
      "name": "OPPO R17",
      "brand": "Oppo",
      "category": "phone",
      "price": 4010,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-r17-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppok1",
      "name": "OPPO K1",
      "brand": "Oppo",
      "category": "phone",
      "price": 2930,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-p-oppo-k1",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k1-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k1-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof11pro",
      "name": "OPPO F11 Pro",
      "brand": "Oppo",
      "category": "phone",
      "price": 8970,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 400
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11-pro-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11-pro-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa5s",
      "name": "OPPO A5s",
      "brand": "Oppo",
      "category": "phone",
      "price": 4960,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 1340
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5s",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5s-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof11",
      "name": "OPPO F11",
      "brand": "Oppo",
      "category": "phone",
      "price": 8430,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f11-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa9",
      "name": "OPPO A9",
      "brand": "Oppo",
      "category": "phone",
      "price": 4050,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a9-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa712018",
      "name": "OPPO A71 2018",
      "brand": "Oppo",
      "category": "phone",
      "price": 1050,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a71-2018-3-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa12",
      "name": "OPPO A12",
      "brand": "Oppo",
      "category": "phone",
      "price": 4790,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 1010
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a12",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a12-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a12-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx2",
      "name": "OPPO Find X2",
      "brand": "Oppo",
      "category": "phone",
      "price": 10490,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x2-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa11k",
      "name": "OPPO A11K",
      "brand": "Oppo",
      "category": "phone",
      "price": 2540,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a11k-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa53s5g",
      "name": "OPPO A53s 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 7810,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a53s-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a53s-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a53s-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa55",
      "name": "OPPO A55",
      "brand": "Oppo",
      "category": "phone",
      "price": 9450,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": -4740
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a55",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a55-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a55-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a55-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindn2flip5g",
      "name": "OPPO Find N2 Flip 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 17420,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-n2-flip-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa78",
      "name": "OPPO A78",
      "brand": "Oppo",
      "category": "phone",
      "price": 8720,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a78-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindn3flip5g",
      "name": "OPPO Find N3 Flip 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 23030,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-n3-flip-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa3x",
      "name": "OPPO A3x",
      "brand": "Oppo",
      "category": "phone",
      "price": 4660,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 460
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3x-4g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3x-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a3x-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa5x5g",
      "name": "OPPO A5x 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 7080,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa5x",
      "name": "OPPO A5X",
      "brand": "Oppo",
      "category": "phone",
      "price": 5800,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 330
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a5x-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx9pro",
      "name": "OPPO Find X9 Pro",
      "brand": "Oppo",
      "category": "phone",
      "price": 59900,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x9-pro-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa6x5g",
      "name": "OPPO A6x 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 9070,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 530
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6x-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6x-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6x-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "opporeno15promini5g",
      "name": "Oppo Reno15 Pro Mini 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 32490,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3270
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno15-pro-mini",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno15-pro-mini-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno15-pro-mini-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa6pro5g",
      "name": "OPPO A6 Pro 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 16150,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 950
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppok14x5g",
      "name": "OPPO K14x 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 9980,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14x-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14x-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14x-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa65g",
      "name": "OPPO A6 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 14250,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1660
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6-5g-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppok145g",
      "name": "OPPO K14 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 12350,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 480
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14-5g-6-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-k14-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa6s5g",
      "name": "OPPO A6s 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 12640,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6s-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6s-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6s-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof335g",
      "name": "OPPO F33 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 20240,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 3990
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppof33pro5g",
      "name": "OPPO F33 Pro 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 21470,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-f33-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx9s",
      "name": "OPPO Find X9s",
      "brand": "Oppo",
      "category": "phone",
      "price": 37430,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 2470
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x9s",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x9s-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x9s-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx9ultra",
      "name": "OPPO Find X9 Ultra",
      "brand": "Oppo",
      "category": "phone",
      "price": 75500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x9-ultra-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "opporeno165g",
      "name": "OPPO Reno16 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 34680,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "opporeno16c5g",
      "name": "OPPO Reno16c 5G",
      "brand": "Oppo",
      "category": "phone",
      "price": 27270,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1330
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16c-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno-16c-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16c-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-reno16c-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppoa6c",
      "name": "OPPO A6c",
      "brand": "Oppo",
      "category": "phone",
      "price": 9410,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 800
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6c",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6c-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-a6c-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oppofindx10",
      "name": "OPPO Find X10",
      "brand": "Oppo",
      "category": "phone",
      "price": 76000,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 9500
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x10-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x10-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-oppo-find-x10-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme2pro",
      "name": "Realme 2 Pro",
      "brand": "Realme",
      "category": "phone",
      "price": 6440,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1170
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-pro-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-pro-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec1",
      "name": "Realme C1",
      "brand": "Realme",
      "category": "phone",
      "price": 1730,
      "storage": [
        "16 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c1-2-gb-16-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme2",
      "name": "Realme 2",
      "brand": "Realme",
      "category": "phone",
      "price": 5710,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-2-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme1",
      "name": "Realme 1",
      "brand": "Realme",
      "category": "phone",
      "price": 4820,
      "storage": [
        "32 GB",
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 690,
        "128 GB": 1600
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-1",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-1-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-1-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-1-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmeu1",
      "name": "Realme U1",
      "brand": "Realme",
      "category": "phone",
      "price": 6100,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-u1",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-u1-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-u1-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-u1-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec2",
      "name": "Realme C2",
      "brand": "Realme",
      "category": "phone",
      "price": 4790,
      "storage": [
        "16 GB",
        "32 GB"
      ],
      "storagePriceOffsets": {
        "16 GB": 0,
        "32 GB": 150
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c2",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c2-2-gb-16-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c2-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c2-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec3",
      "name": "Realme C3",
      "brand": "Realme",
      "category": "phone",
      "price": 6040,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 780
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c3",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c3-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c3-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzo10a",
      "name": "Realme Narzo 10A",
      "brand": "Realme",
      "category": "phone",
      "price": 5270,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 810
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-10a",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-10a-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-10a-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmex7",
      "name": "Realme X7",
      "brand": "Realme",
      "category": "phone",
      "price": 11940,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-x7-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-x7-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-x7-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmex7pro",
      "name": "Realme X7 Pro",
      "brand": "Realme",
      "category": "phone",
      "price": 8190,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-x7-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme8s5g",
      "name": "Realme 8s 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 10870,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-8s-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-8s-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-8s-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec35",
      "name": "Realme C35",
      "brand": "Realme",
      "category": "phone",
      "price": 3920,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 620
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c35",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c35-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c35-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c35-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec30s",
      "name": "Realme C30s",
      "brand": "Realme",
      "category": "phone",
      "price": 3010,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 340
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c30s",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c30s-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c30s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzon655g",
      "name": "Realme Narzo N65 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 5830,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n65",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n65-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n65-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n65-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmegt6",
      "name": "Realme GT 6",
      "brand": "Realme",
      "category": "phone",
      "price": 15830,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3600
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-6",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-6-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-6-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-6-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec61",
      "name": "Realme C61",
      "brand": "Realme",
      "category": "phone",
      "price": 3980,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 300
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c61",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c61-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c61-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c61-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec63",
      "name": "Realme C63",
      "brand": "Realme",
      "category": "phone",
      "price": 4700,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 560
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c63",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c63-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c63-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep1speed5g",
      "name": "Realme P1 Speed 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 7800,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p1-speed-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p1-speed-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p1-speed-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzon63",
      "name": "Realme Narzo N63",
      "brand": "Realme",
      "category": "phone",
      "price": 4030,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 480
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n63",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n63-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-n63-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec755g",
      "name": "Realme C75 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 8490,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c75-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c75-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c75-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec735g",
      "name": "Realme C73 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 7490,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c73-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c73-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c73-5g-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmegt7",
      "name": "Realme GT 7",
      "brand": "Realme",
      "category": "phone",
      "price": 22340,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7-12-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmegt7t",
      "name": "Realme GT 7T",
      "brand": "Realme",
      "category": "phone",
      "price": 18320,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 3530
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7t",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7t-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7t-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-7t-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec71",
      "name": "Realme C71",
      "brand": "Realme",
      "category": "phone",
      "price": 5470,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c71-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme155g",
      "name": "Realme 15 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 17580,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 470
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme15pro5g",
      "name": "Realme 15 Pro 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 18050,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 860,
        "512 GB": 3420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-pro-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-pro-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-15-pro-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep3lite5g",
      "name": "Realme P3 Lite 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 6880,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p3-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p3-lite-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p3-lite-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec855g",
      "name": "Realme C85 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 10070,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c85-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c85-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c85-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmegt8pro",
      "name": "Realme GT 8 Pro",
      "brand": "Realme",
      "category": "phone",
      "price": 37610,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 2450
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-8-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-8-pro-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-gt-8-pto-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme16pro5g",
      "name": "Realme 16 Pro 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 23280,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzo90x5g",
      "name": "Realme Narzo 90x 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 9410,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90x-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90x-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4x5g",
      "name": "Realme P4x 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 9980,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 860
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4x-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4x-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4power5g",
      "name": "Realme P4 Power 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 17180,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1630
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-power-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-power-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-power-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-power-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme16proplus5g",
      "name": "Realme 16 Pro Plus 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 27080,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-plus-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-plus-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-plus-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-pro-plus-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec835g",
      "name": "Realme C83 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 9410,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c83-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c83-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c83-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c83-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzo905g",
      "name": "Realme Narzo 90 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 11510,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-90-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzopower5g",
      "name": "Realme Narzo Power 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 17200,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1040
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-power-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-power-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-power-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4lite",
      "name": "Realme P4 Lite",
      "brand": "Realme",
      "category": "phone",
      "price": 7300,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme165g",
      "name": "Realme 16 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 21380,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 950
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4lite5g",
      "name": "Realme P4 Lite 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 8920,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 300
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4-lite-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmenarzo100lite5g",
      "name": "Realme Narzo 100 Lite 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 8740,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 860
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-100-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-100-lite-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-100-lite-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-narzo-100-lite-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme16t5g",
      "name": "Realme 16T 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 18720,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2660
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16t-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16t-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16t-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16t-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec100x",
      "name": "Realme C100x",
      "brand": "Realme",
      "category": "phone",
      "price": 9740,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c100x-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4r5g",
      "name": "Realme P4R 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 12570,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 3360
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4r-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4r-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4r-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4r-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4r-5g-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmec100i",
      "name": "Realme C100i",
      "brand": "Realme",
      "category": "phone",
      "price": 9500,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-c100i-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realmep4s5g",
      "name": "Realme P4s 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 19950,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 2380
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4s-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4s-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4s-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-p4s-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "realme16x5g",
      "name": "Realme 16X 5G",
      "brand": "Realme",
      "category": "phone",
      "price": 16150,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 3140
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16x-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-realme-16x-5g-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "onepower",
      "name": "One Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 2110,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-one-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog6plus",
      "name": "Moto G6 Plus",
      "brand": "Motorola",
      "category": "phone",
      "price": 1880,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-moto-g6-plus-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoz2force",
      "name": "Moto Z2 Force",
      "brand": "Motorola",
      "category": "phone",
      "price": 1660,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-z2-force-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog6",
      "name": "Moto G6",
      "brand": "Motorola",
      "category": "phone",
      "price": 4360,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 440
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g6",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g6-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g6-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog7power",
      "name": "Moto G7 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 1950,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g7-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog7",
      "name": "Moto G7",
      "brand": "Motorola",
      "category": "phone",
      "price": 1730,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g7-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoone",
      "name": "Moto One",
      "brand": "Motorola",
      "category": "phone",
      "price": 1950,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-one-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "onevision",
      "name": "One Vision",
      "brand": "Motorola",
      "category": "phone",
      "price": 2180,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-one-vision-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "oneaction",
      "name": "One Action",
      "brand": "Motorola",
      "category": "phone",
      "price": 2520,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-one-action-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe6s",
      "name": "Moto E6s",
      "brand": "Motorola",
      "category": "phone",
      "price": 2040,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e6s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "onemacro",
      "name": "One Macro",
      "brand": "Motorola",
      "category": "phone",
      "price": 1950,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-one-macro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedgeplus",
      "name": "Moto Edge Plus",
      "brand": "Motorola",
      "category": "phone",
      "price": 7570,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-plus-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog8powerlite",
      "name": "Moto G8 Power Lite",
      "brand": "Motorola",
      "category": "phone",
      "price": 2610,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g8-power-lite-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motorazr",
      "name": "Moto Razr",
      "brand": "Motorola",
      "category": "phone",
      "price": 9500,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-razr-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "onefusionplus",
      "name": "One Fusion Plus",
      "brand": "Motorola",
      "category": "phone",
      "price": 4540,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-one-fusion-plus-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog9",
      "name": "Moto G9",
      "brand": "Motorola",
      "category": "phone",
      "price": 2650,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g9-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe7plus",
      "name": "Moto E7 Plus",
      "brand": "Motorola",
      "category": "phone",
      "price": 2650,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e7-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motorazr5g",
      "name": "Moto Razr 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 12860,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-razr-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog9power",
      "name": "Moto G9 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 2800,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g9-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog5g",
      "name": "Moto G 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 4730,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog30",
      "name": "Moto G30",
      "brand": "Motorola",
      "category": "phone",
      "price": 3330,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g30-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog10power",
      "name": "Moto G10 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 3100,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g10-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe7power",
      "name": "Moto E7 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 3960,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 1090
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e7-power",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e7-power-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e7-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge20pro",
      "name": "Moto Edge 20 Pro",
      "brand": "Motorola",
      "category": "phone",
      "price": 7500,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-20-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog40fusion",
      "name": "Moto G40 Fusion",
      "brand": "Motorola",
      "category": "phone",
      "price": 8110,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 970
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g40-fusion",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g40-fusion-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g40-fusion-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge20fusion",
      "name": "Moto Edge 20 Fusion",
      "brand": "Motorola",
      "category": "phone",
      "price": 13210,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-20-fusion",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-20-fusion-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-20-fusion-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge20",
      "name": "Moto Edge 20",
      "brand": "Motorola",
      "category": "phone",
      "price": 7040,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-20-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog31",
      "name": "Moto G31",
      "brand": "Motorola",
      "category": "phone",
      "price": 3780,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 360
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g31",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g31-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g31-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog515g",
      "name": "Moto G51 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 5450,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g51-5g-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe40",
      "name": "Moto E40",
      "brand": "Motorola",
      "category": "phone",
      "price": 3710,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e40-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge30pro",
      "name": "Moto Edge 30 Pro",
      "brand": "Motorola",
      "category": "phone",
      "price": 8800,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge30",
      "name": "Moto Edge 30",
      "brand": "Motorola",
      "category": "phone",
      "price": 8010,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog52",
      "name": "Moto G52",
      "brand": "Motorola",
      "category": "phone",
      "price": 3890,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1060
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g52",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g52-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g52-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog715g",
      "name": "Moto G71 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 7010,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g71-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog825g",
      "name": "Moto G82 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 6910,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g82-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g82-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g82-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog22",
      "name": "Moto G22",
      "brand": "Motorola",
      "category": "phone",
      "price": 3790,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g22-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog42",
      "name": "Moto G42",
      "brand": "Motorola",
      "category": "phone",
      "price": 3520,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g42-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog32",
      "name": "Moto G32",
      "brand": "Motorola",
      "category": "phone",
      "price": 4070,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 680
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g32",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g32-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g32-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge30fusion",
      "name": "Moto Edge 30 Fusion",
      "brand": "Motorola",
      "category": "phone",
      "price": 8940,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-fusion-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge30ultra",
      "name": "Moto Edge 30 Ultra",
      "brand": "Motorola",
      "category": "phone",
      "price": 11510,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 430
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-ultra-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-ultra-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-30-ultra-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog72",
      "name": "Moto G72",
      "brand": "Motorola",
      "category": "phone",
      "price": 5230,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g72-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog625g",
      "name": "Moto G62 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 6840,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g62-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g62-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g62-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe32s",
      "name": "Moto E32s",
      "brand": "Motorola",
      "category": "phone",
      "price": 2590,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 190
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e32s",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e32s-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e32s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe13",
      "name": "Moto E13",
      "brand": "Motorola",
      "category": "phone",
      "price": 3690,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 550
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e13",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e13-2-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e13-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e13-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe32",
      "name": "Moto e32",
      "brand": "Motorola",
      "category": "phone",
      "price": 3260,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e32-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog735g",
      "name": "Moto G73 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 7930,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g73-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoe22s",
      "name": "Moto e22s",
      "brand": "Motorola",
      "category": "phone",
      "price": 3080,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-e22s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog8plus",
      "name": "Moto G8 Plus",
      "brand": "Motorola",
      "category": "phone",
      "price": 2570,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g8-plus-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog13",
      "name": "Moto G13",
      "brand": "Motorola",
      "category": "phone",
      "price": 2160,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 930
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g13",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g13-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g13-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog14",
      "name": "Moto G14",
      "brand": "Motorola",
      "category": "phone",
      "price": 4700,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g14-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog04",
      "name": "Moto G04",
      "brand": "Motorola",
      "category": "phone",
      "price": 3400,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 100
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g04",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g04-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g04-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog24power",
      "name": "Moto G24 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 3120,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g24-power",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g24-power-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g24-power-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog04s",
      "name": "Moto G04s",
      "brand": "Motorola",
      "category": "phone",
      "price": 3720,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g04s-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog05",
      "name": "Moto G05",
      "brand": "Motorola",
      "category": "phone",
      "price": 5300,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g05-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motorazr60ultra",
      "name": "Moto Razr 60 Ultra",
      "brand": "Motorola",
      "category": "phone",
      "price": 45200,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-razr-60-ultra-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge70",
      "name": "Moto Edge 70",
      "brand": "Motorola",
      "category": "phone",
      "price": 18550,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog57power5g",
      "name": "Moto G57 Power 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 9350,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g57-power-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog06power",
      "name": "Moto G06 Power",
      "brand": "Motorola",
      "category": "phone",
      "price": 5280,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g06-power-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motosignature",
      "name": "Moto Signature",
      "brand": "Motorola",
      "category": "phone",
      "price": 33440,
      "storage": [
        "256 GB",
        "512 GB",
        "1 TB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 2190,
        "1 TB": 5040
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-signature",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-signature-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-signature-16-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-signature-16-gb-1-tb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge70fusion",
      "name": "Moto Edge 70 Fusion",
      "brand": "Motorola",
      "category": "phone",
      "price": 17580,
      "storage": [
        "128 GB",
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1420,
        "512 GB": 4940
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-fusion",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-fusion-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-fusion-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-fusion-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-fusion-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge70pro5g",
      "name": "Moto Edge 70 Pro 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 24940,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-pro-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog37power5g",
      "name": "Moto G37 Power 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 9980,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1040
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g37-power-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g37-power-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g37-power-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g37-power-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motoedge70proplus5g",
      "name": "Moto Edge 70 Pro Plus 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 31600,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-edge-70-pro-plus-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "motog375g",
      "name": "Moto G37 5G",
      "brand": "Motorola",
      "category": "phone",
      "price": 9550,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-motorola-moto-g37-5g-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel11pro",
      "name": "Google Pixel 11 Pro",
      "brand": "Google",
      "category": "phone",
      "price": 69070,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 5980
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel4a",
      "name": "Google Pixel 4A",
      "brand": "Google",
      "category": "phone",
      "price": 4390,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-4a-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel10profold",
      "name": "Google Pixel 10 Pro Fold",
      "brand": "Google",
      "category": "phone",
      "price": 92300,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-10-pro-fold-16-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel10a",
      "name": "Google Pixel 10a",
      "brand": "Google",
      "category": "phone",
      "price": 36000,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-10a-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel11",
      "name": "Google Pixel 11",
      "brand": "Google",
      "category": "phone",
      "price": 54630,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 6650
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel11proxl",
      "name": "Google Pixel 11 Pro XL",
      "brand": "Google",
      "category": "phone",
      "price": 74580,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 4750
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-xl",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-xl-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-xl-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "googlepixel11profold",
      "name": "Google Pixel 11 Pro Fold",
      "brand": "Google",
      "category": "phone",
      "price": 99500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-google-pixel-11-pro-fold-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocof1",
      "name": "POCO F1",
      "brand": "POCO",
      "category": "phone",
      "price": 7500,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1000,
        "256 GB": 2050
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-poco-f1",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-poco-f1-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-poco-f1-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-xiaomi-poco-f1-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocom2pro",
      "name": "POCO M2 Pro",
      "brand": "POCO",
      "category": "phone",
      "price": 7800,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1080
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-pro-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-pro-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-pro-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocom2",
      "name": "POCO M2",
      "brand": "POCO",
      "category": "phone",
      "price": 6800,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 290
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocox3",
      "name": "POCO X3",
      "brand": "POCO",
      "category": "phone",
      "price": 9570,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 910
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocom3",
      "name": "POCO M3",
      "brand": "POCO",
      "category": "phone",
      "price": 5830,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1240
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m3",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m3-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m3-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m3-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocox3pro",
      "name": "POCO X3 Pro",
      "brand": "POCO",
      "category": "phone",
      "price": 10560,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-pro-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x3-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocom2reloaded",
      "name": "POCO M2 Reloaded",
      "brand": "POCO",
      "category": "phone",
      "price": 3170,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m2-reloaded-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ51",
      "name": "POCO C51",
      "brand": "POCO",
      "category": "phone",
      "price": 4350,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 170
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c51",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c51-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c51-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ65",
      "name": "POCO C65",
      "brand": "POCO",
      "category": "phone",
      "price": 5070,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 760
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c65",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c65-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c65-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c65-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ61",
      "name": "POCO C61",
      "brand": "POCO",
      "category": "phone",
      "price": 4890,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 280
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c61",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c61-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c61-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocof65g",
      "name": "POCO F6 5G",
      "brand": "POCO",
      "category": "phone",
      "price": 13350,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 1220
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-f6",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-f6-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-f6-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-f6-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ71",
      "name": "POCO C71",
      "brand": "POCO",
      "category": "phone",
      "price": 4170,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 300
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c71",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c71-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c71-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ855g",
      "name": "POCO C85 5G",
      "brand": "POCO",
      "category": "phone",
      "price": 7680,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocom85g",
      "name": "POCO M8 5G",
      "brand": "POCO",
      "category": "phone",
      "price": 14060,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1430
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m8-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m8-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m8-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-m8-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ85x",
      "name": "POCO C85x",
      "brand": "POCO",
      "category": "phone",
      "price": 7680,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 480
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85x-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c85x-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocox8pro",
      "name": "POCO X8 Pro",
      "brand": "POCO",
      "category": "phone",
      "price": 20630,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pocox8promax5g",
      "name": "Poco X8 Pro Max 5G",
      "brand": "POCO",
      "category": "phone",
      "price": 27080,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 1420
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro-max",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro-max-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-x8-pro-max-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ81",
      "name": "POCO C81",
      "brand": "POCO",
      "category": "phone",
      "price": 7800,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c81-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "pococ81x",
      "name": "POCO C81X",
      "brand": "POCO",
      "category": "phone",
      "price": 6650,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-poco-c81x-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot7pro",
      "name": "Infinix Hot 7 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 2200,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-7-pro-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixzero5pro",
      "name": "Infinix Zero 5 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 2350,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-zero-5-pro-6-GB-128-GB"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot8",
      "name": "Infinix Hot 8",
      "brand": "Infinix",
      "category": "phone",
      "price": 2460,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-8-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixs5",
      "name": "Infinix S5",
      "brand": "Infinix",
      "category": "phone",
      "price": 1980,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-s5-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixs5pro",
      "name": "Infinix S5 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 2480,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-s5-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot9pro",
      "name": "Infinix Hot 9 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 2950,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-9-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote7",
      "name": "Infinix Note 7",
      "brand": "Infinix",
      "category": "phone",
      "price": 2880,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-7-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmarthd2021",
      "name": "Infinix Smart HD 2021",
      "brand": "Infinix",
      "category": "phone",
      "price": 1770,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-hd-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot10",
      "name": "Infinix Hot 10",
      "brand": "Infinix",
      "category": "phone",
      "price": 4770,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 840
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixzero8i",
      "name": "Infinix Zero 8i",
      "brand": "Infinix",
      "category": "phone",
      "price": 3750,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-zero-8i-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart5",
      "name": "Infinix Smart 5",
      "brand": "Infinix",
      "category": "phone",
      "price": 2110,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-5-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot10play",
      "name": "Infinix Hot 10 Play",
      "brand": "Infinix",
      "category": "phone",
      "price": 4310,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 530
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10-play",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10-play-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10-play-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot10s",
      "name": "Infinix Hot 10s",
      "brand": "Infinix",
      "category": "phone",
      "price": 5590,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10s",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10s-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-10s-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote10",
      "name": "Infinix Note 10",
      "brand": "Infinix",
      "category": "phone",
      "price": 6300,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 460
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-10",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-10-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-10-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote10pro",
      "name": "Infinix Note 10 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 4290,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-10-pro-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot11",
      "name": "Infinix Hot 11",
      "brand": "Infinix",
      "category": "phone",
      "price": 3000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-11-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot11s",
      "name": "Infinix Hot 11S",
      "brand": "Infinix",
      "category": "phone",
      "price": 6270,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": -2960
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-11s",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-11s-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-11s-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote11s",
      "name": "Infinix Note 11S",
      "brand": "Infinix",
      "category": "phone",
      "price": 3170,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 100
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11s",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11s-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11s-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote11",
      "name": "Infinix Note 11",
      "brand": "Infinix",
      "category": "phone",
      "price": 3140,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 170
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart4plus",
      "name": "Infinix Smart 4 Plus",
      "brand": "Infinix",
      "category": "phone",
      "price": 2140,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-4-plus-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot12play",
      "name": "Infinix HOT 12 Play",
      "brand": "Infinix",
      "category": "phone",
      "price": 3670,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-12-play-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot9",
      "name": "Infinix Hot 9",
      "brand": "Infinix",
      "category": "phone",
      "price": 2540,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-9-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote11sfreefireedition",
      "name": "Infinix Note 11s Free Fire Edition",
      "brand": "Infinix",
      "category": "phone",
      "price": 3880,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-11s-free-fire-edition-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot112022",
      "name": "Infinix Hot 11 2022",
      "brand": "Infinix",
      "category": "phone",
      "price": 2610,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-11-2022-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote12turbo",
      "name": "Infinix Note 12 Turbo",
      "brand": "Infinix",
      "category": "phone",
      "price": 3640,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12-turbo-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote12",
      "name": "Infinix Note 12",
      "brand": "Infinix",
      "category": "phone",
      "price": 3890,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 180
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote12pro4g",
      "name": "Infinix Note 12 Pro 4G",
      "brand": "Infinix",
      "category": "phone",
      "price": 4920,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12-pro-4g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot12",
      "name": "Infinix Hot 12",
      "brand": "Infinix",
      "category": "phone",
      "price": 3290,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-12-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart6",
      "name": "Infinix Smart 6",
      "brand": "Infinix",
      "category": "phone",
      "price": 2340,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-6-2-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote125g",
      "name": "Infinix Note 12 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 4200,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12-5g-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart6plus",
      "name": "Infinix Smart 6 Plus",
      "brand": "Infinix",
      "category": "phone",
      "price": 2370,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-6-plus-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot12pro",
      "name": "Infinix Hot 12 Pro",
      "brand": "Infinix",
      "category": "phone",
      "price": 3170,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 160
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-12-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-12-pro-6-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-12-pro-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart6hd",
      "name": "Infinix Smart 6 HD",
      "brand": "Infinix",
      "category": "phone",
      "price": 2060,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-6-hd-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixzeroultra",
      "name": "Infinix Zero Ultra",
      "brand": "Infinix",
      "category": "phone",
      "price": 8260,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-zero-ultra-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixzero20",
      "name": "Infinix Zero 20",
      "brand": "Infinix",
      "category": "phone",
      "price": 4580,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-zero-20-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot205g",
      "name": "Infinix Hot 20 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 3740,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-20",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-20-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-20-5g-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot20play",
      "name": "Infinix Hot 20 Play",
      "brand": "Infinix",
      "category": "phone",
      "price": 3000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-20-play-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote12i",
      "name": "Infinix Note 12i",
      "brand": "Infinix",
      "category": "phone",
      "price": 2800,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-12i-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart7",
      "name": "Infinix Smart 7",
      "brand": "Infinix",
      "category": "phone",
      "price": 1980,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 120
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-7",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-7-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-7-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixzero5g2023turbo",
      "name": "Infinix Zero 5G 2023 Turbo",
      "brand": "Infinix",
      "category": "phone",
      "price": 5760,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-zero-5g-2023-turbo-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart7hd",
      "name": "Infinix Smart 7 HD",
      "brand": "Infinix",
      "category": "phone",
      "price": 1970,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-7-hd-2-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot30i",
      "name": "Infinix Hot 30i",
      "brand": "Infinix",
      "category": "phone",
      "price": 3210,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1480
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30i",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30i-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30i-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote305g",
      "name": "Infinix Note 30 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 5960,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1910
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-30-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-30-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-30-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot305g",
      "name": "Infinix Hot 30 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 4980,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-30-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart8hd",
      "name": "Infinix Smart 8 HD",
      "brand": "Infinix",
      "category": "phone",
      "price": 2940,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-8-hd-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart8",
      "name": "Infinix Smart 8",
      "brand": "Infinix",
      "category": "phone",
      "price": 3090,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-8-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot40i",
      "name": "Infinix Hot 40i",
      "brand": "Infinix",
      "category": "phone",
      "price": 4250,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-40i-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote405g",
      "name": "Infinix Note 40 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 6800,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-40-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixnote50x5g-d04867",
      "name": "Infinix Note 50X 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 5950,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-50x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-50x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-note-50x-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot60i5g",
      "name": "Infinix Hot 60i 5G",
      "brand": "Infinix",
      "category": "phone",
      "price": 6150,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-60i-5g-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixhot605gplus",
      "name": "Infinix Hot 60 5G Plus",
      "brand": "Infinix",
      "category": "phone",
      "price": 6870,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-hot-60-5g-plus-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart9hd",
      "name": "Infinix Smart 9 HD",
      "brand": "Infinix",
      "category": "phone",
      "price": 3900,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-9-hd-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "infinixsmart10",
      "name": "Infinix Smart 10",
      "brand": "Infinix",
      "category": "phone",
      "price": 4000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-infinix-smart-10-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark4",
      "name": "Tecno Spark 4",
      "brand": "TECNO",
      "category": "phone",
      "price": 3370,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 320
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-4",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-4-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-4-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon12air",
      "name": "Tecno Camon 12 Air",
      "brand": "TECNO",
      "category": "phone",
      "price": 3640,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-12-air",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-12-air-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-12-air-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon15pro",
      "name": "Tecno Camon 15 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 3450,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-15-pro-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon15",
      "name": "Tecno Camon 15",
      "brand": "TECNO",
      "category": "phone",
      "price": 2730,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-15-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark5",
      "name": "Tecno Spark 5",
      "brand": "TECNO",
      "category": "phone",
      "price": 2080,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-5-2-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark6air",
      "name": "Tecno Spark 6 Air",
      "brand": "TECNO",
      "category": "phone",
      "price": 4420,
      "storage": [
        "32 GB",
        "64 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0,
        "64 GB": 390
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-6-air",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-6-air-2-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-6-air-3-gb-32-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-6-air-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark5pro",
      "name": "Tecno Spark 5 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 2730,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-5-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnosparkpower2",
      "name": "Tecno Spark Power 2",
      "brand": "TECNO",
      "category": "phone",
      "price": 2650,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-power-2-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnosparkpower2air",
      "name": "Tecno Spark Power 2 Air",
      "brand": "TECNO",
      "category": "phone",
      "price": 2500,
      "storage": [
        "32 GB"
      ],
      "storagePriceOffsets": {
        "32 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-power-2-air-3-gb-32-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon16",
      "name": "Tecno Camon 16",
      "brand": "TECNO",
      "category": "phone",
      "price": 3030,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-16-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova",
      "name": "Tecno POVA",
      "brand": "TECNO",
      "category": "phone",
      "price": 4740,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 680
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon16premier",
      "name": "Tecno Camon 16 Premier",
      "brand": "TECNO",
      "category": "phone",
      "price": 4070,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-16-premier-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark7pro",
      "name": "Tecno Spark 7 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 6120,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-7-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-7-pro-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-7-pro-6-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon17",
      "name": "Tecno Camon 17",
      "brand": "TECNO",
      "category": "phone",
      "price": 3450,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-17-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon17pro",
      "name": "Tecno Camon 17 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 9520,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-17-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-17-pro-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova2",
      "name": "Tecno POVA 2",
      "brand": "TECNO",
      "category": "phone",
      "price": 6180,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1010
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-2",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-2-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-2-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark8",
      "name": "Tecno Spark 8",
      "brand": "TECNO",
      "category": "phone",
      "price": 2420,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8-2-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark8t",
      "name": "Tecno Spark 8T",
      "brand": "TECNO",
      "category": "phone",
      "price": 3110,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8t-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon18",
      "name": "Tecno Camon 18",
      "brand": "TECNO",
      "category": "phone",
      "price": 3520,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-18-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark8pro",
      "name": "Tecno Spark 8 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 3260,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8-pro-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark8c",
      "name": "Tecno Spark 8C",
      "brand": "TECNO",
      "category": "phone",
      "price": 3060,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8c",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8c-3-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova5g",
      "name": "Tecno Pova 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 5000,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopovaneo",
      "name": "Tecno Pova Neo",
      "brand": "TECNO",
      "category": "phone",
      "price": 3170,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-neo-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova3",
      "name": "Tecno Pova 3",
      "brand": "TECNO",
      "category": "phone",
      "price": 3370,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 230
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-3",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-3-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-3-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark8p",
      "name": "Tecno Spark 8P",
      "brand": "TECNO",
      "category": "phone",
      "price": 3260,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-8p-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark9",
      "name": "Tecno Spark 9",
      "brand": "TECNO",
      "category": "phone",
      "price": 3090,
      "storage": [
        "64 GB",
        "128 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 360
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-9",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-9-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-9-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon19",
      "name": "Tecno Camon 19",
      "brand": "TECNO",
      "category": "phone",
      "price": 4240,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-19-6-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon19neo",
      "name": "Tecno Camon 19 Neo",
      "brand": "TECNO",
      "category": "phone",
      "price": 4170,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-19-neo-6-gb-128"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon19pro5g",
      "name": "Tecno Camon 19 Pro 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 7410,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 790
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-19-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-19-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-19-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon20",
      "name": "Tecno Camon 20",
      "brand": "TECNO",
      "category": "phone",
      "price": 7500,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon20premier5g",
      "name": "Tecno Camon 20 Premier 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 9600,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-premier",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-premier-5g-8-gb-512-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-premier-5g-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon20pro5g",
      "name": "Tecno Camon 20 Pro 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 8790,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1190
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-pro-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20-pro-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova4",
      "name": "Tecno Pova 4",
      "brand": "TECNO",
      "category": "phone",
      "price": 3990,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-4-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark105g",
      "name": "Tecno Spark 10 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 5840,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 570,
        "256 GB": 1380
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-10-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-10-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-10-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-10-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark7p",
      "name": "Tecno Spark 7P",
      "brand": "TECNO",
      "category": "phone",
      "price": 2840,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-7p-4-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnosparkgo2023",
      "name": "Tecno Spark Go 2023",
      "brand": "TECNO",
      "category": "phone",
      "price": 4200,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-go-2023-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnosparkgo3",
      "name": "Tecno Spark GO 3",
      "brand": "TECNO",
      "category": "phone",
      "price": 6250,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-go-3-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon305g",
      "name": "Tecno Camon 30 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 12600,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-30-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon30premier5g",
      "name": "Tecno Camon 30 Premier 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 14000,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-30-premier-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnocamon20spro5g",
      "name": "Tecno Camon 20s Pro 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 9550,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-camon-20s-pro-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnophantomvflip25g",
      "name": "Tecno Phantom V Flip2 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 8500,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-phantom-v-flip2-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "tecnophantomvfold25g",
      "name": "Tecno Phantom V Fold2 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 8500,
      "storage": [
        "512 GB"
      ],
      "storagePriceOffsets": {
        "512 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-phantom-v-fold2-5g-12-gb-512-gb"
    ],
    "evidence": "Cashify lists this model and storage without a published resale value; CellZ uses an indicative comparable-model estimate, checked 2026-12-13."
  },
  {
    "device": {
      "id": "tecnophantomvflip5g",
      "name": "Tecno Phantom V Flip 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 13800,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-phantom-v-flip-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnospark20pro5g",
      "name": "Tecno Spark 20 Pro 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 7550,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 430
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-20-pro-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-20-pro-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-spark-20-pro-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopova5pro",
      "name": "Tecno Pova 5 Pro",
      "brand": "TECNO",
      "category": "phone",
      "price": 7790,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 670
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-5-pro",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-5-pro-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-5-pro-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopopx",
      "name": "Tecno POP X",
      "brand": "TECNO",
      "category": "phone",
      "price": 6000,
      "storage": [
        "64 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pop-x-4-gb-64-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "tecnopovacurve25g",
      "name": "Tecno Pova Curve 2 5G",
      "brand": "TECNO",
      "category": "phone",
      "price": 16720,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 570
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-curve-2-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-curve-2-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-tecno-pova-curve-2-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqoo3",
      "name": "iQOO 3",
      "brand": "iQOO",
      "category": "phone",
      "price": 14300,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1120
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-3",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-3-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-3-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqooz6",
      "name": "iQOO Z6",
      "brand": "iQOO",
      "category": "phone",
      "price": 5400,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z6-4g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z6-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z6-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z6-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqoo35g",
      "name": "iQOO 3 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 6960,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-3-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqoo125g",
      "name": "iQOO 12 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 23280,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 2970
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-12-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-12-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-12-5g-16-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-12-5g-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqoo155g",
      "name": "iQOO 15 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 39240,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 470
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15-5g-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15-5g-16-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqoo15r",
      "name": "iQOO 15R",
      "brand": "iQOO",
      "category": "phone",
      "price": 29450,
      "storage": [
        "256 GB",
        "512 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0,
        "512 GB": 4280
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15r-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15r-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15r-12-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-15r-12-gb-512-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqooz11x5g",
      "name": "iQOO Z11x 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 15490,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 1610
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11x-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11x-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11x-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11x-5g-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqooz11xa5g",
      "name": "iQOO Z11xa 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 19000,
      "storage": [
        "128 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11xa-5g-8-gb-128-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqooz115g",
      "name": "iQOO Z11 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 21850,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 5700
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-5g-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-5g-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-5g-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "iqooz11lite5g",
      "name": "iQOO Z11 Lite 5G",
      "brand": "iQOO",
      "category": "phone",
      "price": 11210,
      "storage": [
        "64 GB",
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "64 GB": 0,
        "128 GB": 1430,
        "256 GB": 4470
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-lite-5g",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-lite-5g-4-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-lite-5g-4-gb-64-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-lite-5g-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-iqoo-z11-lite-5g-6-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "nothingphone2aplus",
      "name": "Nothing Phone 2a Plus",
      "brand": "Nothing",
      "category": "phone",
      "price": 17170,
      "storage": [
        "256 GB"
      ],
      "storagePriceOffsets": {
        "256 GB": 0
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-2a-plus",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-2a-plus-8-gb-256-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-2a-plus-12-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "nothingphone3alite",
      "name": "Nothing Phone 3a Lite",
      "brand": "Nothing",
      "category": "phone",
      "price": 14110,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 770
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-3a-lite",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-3a-lite-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-3a-lite-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  },
  {
    "device": {
      "id": "nothingphone4b",
      "name": "Nothing Phone 4b",
      "brand": "Nothing",
      "category": "phone",
      "price": 19000,
      "storage": [
        "128 GB",
        "256 GB"
      ],
      "storagePriceOffsets": {
        "128 GB": 0,
        "256 GB": 4280
      }
    },
    "sources": [
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-4b",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-4b-6-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-4b-8-gb-128-gb",
      "https://www.cashify.in/sell-old-mobile-phone/used-nothing-phone-4b-8-gb-256-gb"
    ],
    "evidence": "Cashify model and variant listings checked 2026-12-13; minimum listed value across RAM options for each capacity."
  }];
export const cashifyDevices: Device[] = cashifyEntries.map((entry) => entry.device);
export const sourcedDevices: Device[] = [...iphoneEntries, ...cashifyEntries].map(
  (entry) => entry.device,
);
export const sourcedStorageSpecifications = Object.fromEntries(
  [...iphoneEntries, ...cashifyEntries].map((entry) => [
    entry.device.id,
    {
      storage: entry.device.storage,
      sources: entry.sources,
      evidence: entry.evidence,
    },
  ]),
);
