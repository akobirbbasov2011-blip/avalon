export const productsData = [
    {
        id: 1,
        category: 'washing-machines',
        title: "AVL-WM 6020 S",
        price: "$499",
        priceValue: 499,
        rating: 5,
        article: "5023941",
        brand: "AVALON",
        energyClass: "A+++",
        isNew: true,
        topSeller: true,
        image: "/products/washing_machine.png",
        thumbnails: [
            "/products/washing_machine.png",
            "/products/washing_machine.png",
            "/products/washing_machine.png"
        ],
        colors: ["#FFFFFF", "#000000", "#C0C0C0"],
        specs: ["6kg capacity", "1200 RPM", "Steam Wash", "BLDC Inverter"],
        characteristics: [
            { label: "Load capacity", value: "6 kg" },
            { label: "Maximum spin speed", value: "1200 RPM" },
            { label: "Features", value: "Steam Wash, EcoBubble" },
            { label: "Control type", value: "Electronic + Dial" },
            { label: "Number of automatic programs", value: "15" },
            { label: "Energy efficiency class", value: "A+++" },
            { label: "Display type", value: "LED Digital" },
            { label: "Motor type", value: "BLDC Inverter Motor" },
            { label: "Noise level (Wash/Spin)", value: "54 dB / 72 dB" },
            { label: "Dimensions (W x D x H)", value: "600 x 450 x 850 mm" }
        ]
    },
    {
        id: 2,
        category: 'refrigerators',
        title: "AVL-REF 7050 X",
        price: "$1299",
        priceValue: 1299,
        rating: 5,
        article: "9048217",
        brand: "AVALON",
        energyClass: "A++",
        isNew: false,
        topSeller: true,
        image: "/products/refrigerator.png",
        thumbnails: [
            "/products/refrigerator.png",
            "/products/refrigerator.png",
            "/products/refrigerator.png"
        ],
        colors: ["#E5E4E2", "#000000"],
        specs: ["500L Capacity", "No Frost", "Smart Inverter", "Multi-Air Flow"],
        characteristics: [
            { label: "Total capacity", value: "500 L" },
            { label: "Freezer capacity", value: "150 L" },
            { label: "Cooling system", value: "No Frost" },
            { label: "Features", value: "Water Dispenser, Wine Rack" },
            { label: "Control type", value: "Touch Control" },
            { label: "Energy efficiency class", value: "A++" },
            { label: "Display type", value: "External LED" },
            { label: "Motor type", value: "Smart Inverter Compressor" },
            { label: "Noise level", value: "39 dB" },
            { label: "Dimensions (W x D x H)", value: "912 x 716 x 1780 mm" }
        ]
    },
    {
        id: 3,
        category: 'vacuum-cleaners',
        title: "AVL-VCC 3000 Aura",
        price: "$349",
        priceValue: 349,
        rating: 5,
        article: "3029148",
        brand: "AVALON",
        energyClass: "A+",
        isNew: true,
        topSeller: false,
        image: "/products/vacuum.png",
        thumbnails: [
            "/products/vacuum.png",
            "/products/vacuum.png",
            "/products/vacuum.png"
        ],
        colors: ["#FFFFFF", "#000000", "#FFD700"],
        specs: ["Cordless", "45 min runtime", "LED Brush", "HEPA Filter"],
        characteristics: [
            { label: "Power", value: "450 W" },
            { label: "Suction power", value: "250 AW" },
            { label: "Battery life", value: "Up to 60 mins" },
            { label: "Charging time", value: "3.5 hours" },
            { label: "Dust container capacity", value: "0.8 L" },
            { label: "Filter type", value: "HEPA H13" },
            { label: "Modes", value: "Eco, Auto, Turbo" },
            { label: "Motor type", value: "High-Speed Brushless Motor" },
            { label: "Noise level", value: "75 dB" },
            { label: "Weight", value: "2.5 kg" }
        ]
    },
    {
        id: 4,
        category: 'dishwashers',
        title: "AVL-DW 800 Premium",
        price: "$799",
        priceValue: 799,
        rating: 4,
        article: "7048392",
        brand: "AVALON",
        energyClass: "A+++",
        isNew: false,
        topSeller: false,
        image: "/products/dishwasher.png",
        thumbnails: [
            "/products/dishwasher.png",
            "/products/dishwasher.png",
            "/products/dishwasher.png"
        ],
        colors: ["#FFFFFF", "#C0C0C0"],
        specs: ["14 Place Settings", "Auto Door", "Silent Operation", "Eco Wash"],
        characteristics: [
            { label: "Place settings", value: "14" },
            { label: "Number of programs", value: "8" },
            { label: "Water consumption", value: "9.5 L per cycle" },
            { label: "Control type", value: "Touch Controls" },
            { label: "Energy efficiency class", value: "A+++" },
            { label: "Display type", value: "In-built LED" },
            { label: "Motor type", value: "BLDC Inverter" },
            { label: "Noise level", value: "42 dB" },
            { label: "Inner tub material", value: "Stainless Steel" },
            { label: "Dimensions (W x D x H)", value: "600 x 600 x 850 mm" }
        ]
    }
];
