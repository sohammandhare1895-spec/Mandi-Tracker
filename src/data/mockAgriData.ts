import { APMCPriceItem, BuyerBid, TransporterOption, WarehouseOption, FPOBulkLot, CropType } from '../types';

export const MAHARASHTRA_DISTRICTS = [
  "Ahmednagar", "Akola", "Amravati", "Chhatrapati Sambhajinagar (Aurangabad)",
  "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli",
  "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur",
  "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar",
  "Nashik", "Dharashiv (Osmanabad)", "Palghar", "Parbhani", "Pune",
  "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur",
  "Thane", "Wardha", "Washim", "Yavatmal"
];

export const CROPS_DATA: {
  type: CropType;
  iconName: string;
  name: { en: string; mr: string; hi: string };
  avgYield: string;
  season: string;
  standardMoisture: string;
  defaultBasePrice: number;
}[] = [
  {
    type: 'Onion',
    iconName: 'Layers',
    name: { en: 'Onion (Red & White)', mr: 'कांदा (लाल व पांढरा)', hi: 'प्याज (लाल और सफेद)' },
    avgYield: '15-20 Ton/Acre',
    season: 'Rabi / Late Kharif',
    standardMoisture: '< 12%',
    defaultBasePrice: 2850
  },
  {
    type: 'Soybean',
    iconName: 'Wheat',
    name: { en: 'Soybean (Yellow)', mr: 'सोयाबीन (पिवळा)', hi: 'सोयाबीन (पीला)' },
    avgYield: '10-14 Qtl/Acre',
    season: 'Kharif',
    standardMoisture: '< 10%',
    defaultBasePrice: 4780
  },
  {
    type: 'Cotton',
    iconName: 'Cloud',
    name: { en: 'Cotton (Medium & Long Staple)', mr: 'कापूस (मध्यम व लांब धागा)', hi: 'कपास (सफेद सोना)' },
    avgYield: '12-16 Qtl/Acre',
    season: 'Kharif',
    standardMoisture: '< 8%',
    defaultBasePrice: 7420
  },
  {
    type: 'Wheat',
    iconName: 'Sun',
    name: { en: 'Wheat (Sharbati & Lokwan)', mr: 'गहू (शरबती व लोकवन)', hi: 'गेहूं (शरबती व लोकवन)' },
    avgYield: '18-22 Qtl/Acre',
    season: 'Rabi',
    standardMoisture: '< 11%',
    defaultBasePrice: 2640
  },
  {
    type: 'Pomegranate',
    iconName: 'Sparkles',
    name: { en: 'Pomegranate (Bhagwa)', mr: 'डाळिंब (भगवा)', hi: 'अनार (भगवा)' },
    avgYield: '8-12 Ton/Acre',
    season: 'Mrig / Hasta Bahar',
    standardMoisture: 'Fresh Fruit',
    defaultBasePrice: 9200
  },
  {
    type: 'Grapes',
    iconName: 'Wine',
    name: { en: 'Grapes (Thompson & Sonaka)', mr: 'द्राक्षे (थॉमसन व सोनाका)', hi: 'अंगूर (थॉम्पसन)' },
    avgYield: '12-15 Ton/Acre',
    season: 'Summer / Rabi',
    standardMoisture: 'Brix > 18°',
    defaultBasePrice: 6800
  },
  {
    type: 'Tomato',
    iconName: 'CircleDot',
    name: { en: 'Tomato (Hybrid & Desi)', mr: 'टोमॅटो (हायब्रिड व गावरान)', hi: 'टमाटर (हाइब्रिड)' },
    avgYield: '25-30 Ton/Acre',
    season: 'Year-round',
    standardMoisture: 'Fresh Pluck',
    defaultBasePrice: 1950
  },
  {
    type: 'Turmeric',
    iconName: 'Flame',
    name: { en: 'Turmeric (Rajapuri & Salem)', mr: 'हळद (राजापुरी व सेलम)', hi: 'हल्दी (राजापुरी)' },
    avgYield: '20-25 Qtl/Acre',
    season: 'Kharif-Rabi',
    standardMoisture: '< 9%',
    defaultBasePrice: 14200
  },
  {
    type: 'Maize',
    iconName: 'Boxes',
    name: { en: 'Maize / Corn (Yellow)', mr: 'मका (पिवळा हायब्रिड)', hi: 'मक्का (पीला)' },
    avgYield: '22-28 Qtl/Acre',
    season: 'Kharif / Rabi',
    standardMoisture: '< 13%',
    defaultBasePrice: 2280
  },
  {
    type: 'Sugarcane',
    iconName: 'Trees',
    name: { en: 'Sugarcane (Co 86032)', mr: 'ऊस (को ८६०३२)', hi: 'गन्ना (को 86032)' },
    avgYield: '45-60 Ton/Acre',
    season: 'Adsali / Suru',
    standardMoisture: 'High Sucrose',
    defaultBasePrice: 3350
  }
];

export const MOCK_APMC_PRICES: APMCPriceItem[] = [
  {
    id: 'apmc-1',
    mandi: 'Lasalgaon APMC',
    district: 'Nashik',
    crop: 'Onion',
    cropLocalName: { mr: 'कांदा', hi: 'प्याज', en: 'Onion' },
    minPrice: 2450,
    maxPrice: 3220,
    modalPrice: 2880,
    dailyChange: 4.8,
    trend: 'up',
    arrivalsTonnes: 1840,
    lastUpdated: '10 Mins ago'
  },
  {
    id: 'apmc-2',
    mandi: 'Vashi APMC Navi Mumbai',
    district: 'Thane',
    crop: 'Onion',
    cropLocalName: { mr: 'कांदा', hi: 'प्याज', en: 'Onion' },
    minPrice: 2750,
    maxPrice: 3500,
    modalPrice: 3150,
    dailyChange: 3.2,
    trend: 'up',
    arrivalsTonnes: 1420,
    lastUpdated: '15 Mins ago'
  },
  {
    id: 'apmc-3',
    mandi: 'Latur APMC',
    district: 'Latur',
    crop: 'Soybean',
    cropLocalName: { mr: 'सोयाबीन', hi: 'सोयाबीन', en: 'Soybean' },
    minPrice: 4550,
    maxPrice: 5120,
    modalPrice: 4890,
    dailyChange: 2.1,
    trend: 'up',
    arrivalsTonnes: 980,
    lastUpdated: '22 Mins ago'
  },
  {
    id: 'apmc-4',
    mandi: 'Akola APMC',
    district: 'Akola',
    crop: 'Cotton',
    cropLocalName: { mr: 'कापूस', hi: 'कपास', en: 'Cotton' },
    minPrice: 7100,
    maxPrice: 7850,
    modalPrice: 7540,
    dailyChange: -1.2,
    trend: 'down',
    arrivalsTonnes: 760,
    lastUpdated: '35 Mins ago'
  },
  {
    id: 'apmc-5',
    mandi: 'Nagpur Cotton APMC',
    district: 'Nagpur',
    crop: 'Cotton',
    cropLocalName: { mr: 'कापूस', hi: 'कपास', en: 'Cotton' },
    minPrice: 7250,
    maxPrice: 7920,
    modalPrice: 7680,
    dailyChange: 1.5,
    trend: 'up',
    arrivalsTonnes: 650,
    lastUpdated: '18 Mins ago'
  },
  {
    id: 'apmc-6',
    mandi: 'Pune Gultekdi APMC',
    district: 'Pune',
    crop: 'Wheat',
    cropLocalName: { mr: 'गहू', hi: 'गेहूं', en: 'Wheat' },
    minPrice: 2480,
    maxPrice: 2950,
    modalPrice: 2720,
    dailyChange: 0.8,
    trend: 'stable',
    arrivalsTonnes: 820,
    lastUpdated: '5 Mins ago'
  },
  {
    id: 'apmc-7',
    mandi: 'Solapur APMC',
    district: 'Solapur',
    crop: 'Pomegranate',
    cropLocalName: { mr: 'डाळिंब', hi: 'अनार', en: 'Pomegranate' },
    minPrice: 8400,
    maxPrice: 11200,
    modalPrice: 9650,
    dailyChange: 5.4,
    trend: 'up',
    arrivalsTonnes: 430,
    lastUpdated: '40 Mins ago'
  },
  {
    id: 'apmc-8',
    mandi: 'Narayangaon APMC',
    district: 'Pune',
    crop: 'Tomato',
    cropLocalName: { mr: 'टोमॅटो', hi: 'टमाटर', en: 'Tomato' },
    minPrice: 1600,
    maxPrice: 2350,
    modalPrice: 1980,
    dailyChange: -3.8,
    trend: 'down',
    arrivalsTonnes: 2100,
    lastUpdated: '12 Mins ago'
  },
  {
    id: 'apmc-9',
    mandi: 'Sangli APMC',
    district: 'Sangli',
    crop: 'Turmeric',
    cropLocalName: { mr: 'हळद', hi: 'हल्दी', en: 'Turmeric' },
    minPrice: 13500,
    maxPrice: 15800,
    modalPrice: 14750,
    dailyChange: 6.2,
    trend: 'up',
    arrivalsTonnes: 340,
    lastUpdated: '25 Mins ago'
  }
];

export const MOCK_BUYERS: BuyerBid[] = [
  {
    id: 'bid-1',
    buyerName: 'Vikram Joshi (Procurement Lead)',
    companyName: 'BigBasket Fresh Agri Source',
    buyerType: 'Corporate Retailer',
    location: 'Bhiwandi Hub',
    district: 'Thane',
    verified: true,
    mandiLicense: 'MSAMB-BHI-2024-8902',
    rating: 4.9,
    completedDeals: 342,
    bidPricePerQuintal: 2950,
    totalLotOffer: 147500, // for 50 Qtl
    paymentTerms: '100% Escrow on Weighment',
    pickupType: 'Farmgate Pickup',
    validForHours: 18,
    buyerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'bid-2',
    buyerName: 'Rajesh Patil & Sons',
    companyName: 'Sahyadri Agro Exports Ltd.',
    buyerType: 'Exporters Group',
    location: 'Pimpalgaon Baswant',
    district: 'Nashik',
    verified: true,
    mandiLicense: 'APMC-NSK-EXP-1142',
    rating: 4.8,
    completedDeals: 512,
    bidPricePerQuintal: 3050,
    totalLotOffer: 152500,
    paymentTerms: '25% Advance Escrow + 75% Delivery',
    pickupType: 'Farmgate Pickup',
    validForHours: 12,
    buyerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'bid-3',
    buyerName: 'Anil Agarwal',
    companyName: 'Reliance Retail Agri Wholesale',
    buyerType: 'Corporate Retailer',
    location: 'Turbhe APMC Complex',
    district: 'Navi Mumbai',
    verified: true,
    mandiLicense: 'VSH-DIR-COMM-7731',
    rating: 4.9,
    completedDeals: 820,
    bidPricePerQuintal: 2920,
    totalLotOffer: 146000,
    paymentTerms: 'Instant T+0 UPI Settlement',
    pickupType: 'Farmgate Pickup',
    validForHours: 24,
    buyerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
  },
  {
    id: 'bid-4',
    buyerName: 'Sunil Deshmukh',
    companyName: 'ITC Choupal Agri Processing',
    buyerType: 'Food Processor',
    location: 'Ranjangaon MIDC',
    district: 'Pune',
    verified: true,
    mandiLicense: 'PUN-ITC-IND-552',
    rating: 4.7,
    completedDeals: 219,
    bidPricePerQuintal: 2880,
    totalLotOffer: 144000,
    paymentTerms: 'Escrow Digital Guarantee',
    pickupType: 'Mandi Delivery',
    validForHours: 36,
    buyerAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80'
  }
];

export const MOCK_TRANSPORTERS: TransporterOption[] = [
  {
    id: 'trans-1',
    transporterName: 'Kisan Express Agri Logistics',
    vehicleType: 'Mahindra Bolero Maxi Truck (1.5T)',
    capacityTonnes: 2.0,
    driverName: 'Sanjay Shinde',
    driverPhone: '+91 98224 51098',
    rating: 4.9,
    completedTrips: 184,
    ratePerKm: 18,
    estimatedFreight: 1450,
    etaMinutes: 35,
    currentLocation: 'Lasalgaon Bypass (6.2 km away)',
    gpsTracked: true
  },
  {
    id: 'trans-2',
    transporterName: 'Maha-Raftar Fleet Services',
    vehicleType: 'Tata 407 (3.5T)',
    capacityTonnes: 4.0,
    driverName: 'Pravin Jadhav',
    driverPhone: '+91 94231 88412',
    rating: 4.8,
    completedTrips: 310,
    ratePerKm: 24,
    estimatedFreight: 2200,
    etaMinutes: 45,
    currentLocation: 'Niphad Toll Naka (11 km away)',
    gpsTracked: true
  },
  {
    id: 'trans-3',
    transporterName: 'Sahyadri Agri Freight Corridors',
    vehicleType: 'Eicher Pro 14ft (7T)',
    capacityTonnes: 7.5,
    driverName: 'Dnyaneshwar Gaikwad',
    driverPhone: '+91 97633 49012',
    rating: 4.9,
    completedTrips: 450,
    ratePerKm: 34,
    estimatedFreight: 3600,
    etaMinutes: 55,
    currentLocation: 'Nashik Highway Hub (18 km away)',
    gpsTracked: true
  },
  {
    id: 'trans-4',
    transporterName: 'Krishi Cold-Chain Reefer Logistics',
    vehicleType: 'Reefer Cold Van (5T)',
    capacityTonnes: 5.0,
    driverName: 'Mahesh Kadam',
    driverPhone: '+91 98902 33419',
    rating: 4.95,
    completedTrips: 128,
    ratePerKm: 42,
    estimatedFreight: 4800,
    etaMinutes: 60,
    currentLocation: 'Pimpalgaon Cold Hub (14 km away)',
    gpsTracked: true
  }
];

export const MOCK_WAREHOUSES: WarehouseOption[] = [
  {
    id: 'wh-1',
    name: 'MahaFPC Integrated Cold Storage & Packhouse',
    type: 'Cold Storage',
    location: 'Lasalgaon Industrial Agro Park',
    district: 'Nashik',
    distanceKm: 8.5,
    totalCapacityTonnes: 5000,
    availableSpaceTonnes: 1420,
    occupancyPercentage: 71,
    dailyRatePerQuintal: 4.5,
    subsidyEligible: true,
    eNWRReady: true,
    temperatureControlled: true,
    contactNumber: '+91 253 2451992'
  },
  {
    id: 'wh-2',
    name: 'MSWC State Warehousing Corporation',
    type: 'WDRA Accredited Dry Warehouse',
    location: 'Manmad Road Godown No. 4',
    district: 'Nashik',
    distanceKm: 14.2,
    totalCapacityTonnes: 12000,
    availableSpaceTonnes: 3800,
    occupancyPercentage: 68,
    dailyRatePerQuintal: 2.8,
    subsidyEligible: true,
    eNWRReady: true,
    temperatureControlled: false,
    contactNumber: '+91 253 2774100'
  },
  {
    id: 'wh-3',
    name: 'Godavari Agri Silos & Preservation Hub',
    type: 'Silo Storage',
    location: 'Kopargaon Junction',
    district: 'Ahmednagar',
    distanceKm: 28.0,
    totalCapacityTonnes: 8000,
    availableSpaceTonnes: 2650,
    occupancyPercentage: 66,
    dailyRatePerQuintal: 3.2,
    subsidyEligible: true,
    eNWRReady: true,
    temperatureControlled: true,
    contactNumber: '+91 2423 223401'
  }
];

export const MOCK_FPO_POOLS: FPOBulkLot[] = [
  {
    id: 'fpo-lot-101',
    fpoName: 'Godavari Valley Farmer Producer Co. Ltd.',
    district: 'Nashik',
    crop: 'Onion',
    targetLotSizeTonnes: 25.0,
    currentPooledTonnes: 18.5,
    minPricePerTon: 31000, // ₹3100/Qtl
    corporateBuyerTarget: 'ITC & Reliance Fresh Bulk Export RFP',
    status: 'Open for Aggregation',
    createdDate: '2026-08-26',
    deadlineDate: '2026-08-30',
    contributors: [
      {
        id: 'c-1',
        name: 'Tukaram Pandurang Shinde',
        village: 'Vinchur, Niphad',
        phone: '+91 98220 12345',
        allocatedTonnage: 4.5,
        grade: 'Grade A',
        moisturePercentage: 11.2,
        bankAccountLast4: '4821',
        sharePercentage: 24.3,
        calculatedPayout: 139500,
        status: 'Verified'
      },
      {
        id: 'c-2',
        name: 'Namdeo Babanrao Borse',
        village: 'Khedgaon, Dindori',
        phone: '+91 94222 98765',
        allocatedTonnage: 6.0,
        grade: 'Grade A',
        moisturePercentage: 10.8,
        bankAccountLast4: '7109',
        sharePercentage: 32.4,
        calculatedPayout: 186000,
        status: 'Verified'
      },
      {
        id: 'c-3',
        name: 'Sunita Ashok Gite',
        village: 'Chandwad',
        phone: '+91 97654 32109',
        allocatedTonnage: 3.5,
        grade: 'Grade A',
        moisturePercentage: 11.5,
        bankAccountLast4: '3304',
        sharePercentage: 18.9,
        calculatedPayout: 108500,
        status: 'Pledged'
      },
      {
        id: 'c-4',
        name: 'Vitthal Laxman Patil',
        village: 'Pimpalgaon',
        phone: '+91 98901 23456',
        allocatedTonnage: 4.5,
        grade: 'Grade A',
        moisturePercentage: 11.0,
        bankAccountLast4: '9082',
        sharePercentage: 24.4,
        calculatedPayout: 139500,
        status: 'Verified'
      }
    ]
  },
  {
    id: 'fpo-lot-102',
    fpoName: 'Marathwada Soybean Agro Federation (MahaAgro)',
    district: 'Latur',
    crop: 'Soybean',
    targetLotSizeTonnes: 40.0,
    currentPooledTonnes: 32.0,
    minPricePerTon: 52000, // ₹5200/Qtl
    corporateBuyerTarget: 'Adani Wilmar Solvent Extraction Lot',
    status: 'Open for Aggregation',
    createdDate: '2026-08-25',
    deadlineDate: '2026-09-02',
    contributors: [
      {
        id: 'c-5',
        name: 'Gajanan Rao Kulkarni',
        village: 'Ausa, Latur',
        phone: '+91 94030 44556',
        allocatedTonnage: 12.0,
        grade: 'Grade A',
        moisturePercentage: 9.4,
        bankAccountLast4: '6712',
        sharePercentage: 37.5,
        calculatedPayout: 624000,
        status: 'Verified'
      },
      {
        id: 'c-6',
        name: 'Maruti Baburao Jadhav',
        village: 'Nilanga',
        phone: '+91 98811 22334',
        allocatedTonnage: 10.0,
        grade: 'Grade A',
        moisturePercentage: 9.8,
        bankAccountLast4: '1190',
        sharePercentage: 31.25,
        calculatedPayout: 520000,
        status: 'Verified'
      },
      {
        id: 'c-7',
        name: 'Kavita Rajesh Shriram',
        village: 'Renapur',
        phone: '+91 97300 77889',
        allocatedTonnage: 10.0,
        grade: 'Grade A',
        moisturePercentage: 9.5,
        bankAccountLast4: '5541',
        sharePercentage: 31.25,
        calculatedPayout: 520000,
        status: 'Verified'
      }
    ]
  }
];

export const AI_PREDICTIONS: Record<CropType, {
  todayAvg: number;
  forecast4Days: number;
  expectedDiffPercent: number;
  recommendation: 'HOLD' | 'SELL_NOW';
  reasonKey: string;
  reasons: string[];
  confidence: number;
  historical7Days: { day: string; price: number; projected?: boolean }[];
}> = {
  Onion: {
    todayAvg: 2880,
    forecast4Days: 3140,
    expectedDiffPercent: 9.0,
    recommendation: 'HOLD',
    reasonKey: 'Nashik & Ahmednagar Mandi arrivals projected to decline by 16% over the next 72 hours due to unseasonal rain forecast in lower belts. Wholesale buyers from Delhi & Mumbai are building reserve inventory, pushing procurement premiums.',
    reasons: [
      '📉 Lasalgaon arrivals down 14% week-on-week',
      '🚢 JNPT Port export container demand surged +12% for Dubai/Colombo',
      '🌧️ IMD rain alert in Lasalgaon/Yeola may delay fresh field harvest',
      '💰 NCDEX Onion spot index trading +8.2% in forward delivery'
    ],
    confidence: 94,
    historical7Days: [
      { day: 'Day -3', price: 2720 },
      { day: 'Day -2', price: 2790 },
      { day: 'Day -1', price: 2840 },
      { day: 'Today', price: 2880 },
      { day: '+2 Days', price: 2990, projected: true },
      { day: '+3 Days', price: 3080, projected: true },
      { day: '+4 Days', price: 3140, projected: true }
    ]
  },
  Soybean: {
    todayAvg: 4890,
    forecast4Days: 5180,
    expectedDiffPercent: 5.9,
    recommendation: 'HOLD',
    reasonKey: 'Global crude edible oil import duty adjustments & heavy domestic crushing demand from solvent extraction plants in MP and Vidarbha are supporting bullish momentum.',
    reasons: [
      '📈 Solvent extraction plants operating at 92% capacity',
      '🌍 CBOT Soy futures up 2.4% on Latin American supply squeeze',
      '🏭 Latur & Akola millers quoting ₹150/qtl spot premium for low moisture lots',
      '📊 Government MSP support floor of ₹4,892 holding strong'
    ],
    confidence: 91,
    historical7Days: [
      { day: 'Day -3', price: 4760 },
      { day: 'Day -2', price: 4810 },
      { day: 'Day -1', price: 4850 },
      { day: 'Today', price: 4890 },
      { day: '+2 Days', price: 4990, projected: true },
      { day: '+3 Days', price: 5090, projected: true },
      { day: '+4 Days', price: 5180, projected: true }
    ]
  },
  Cotton: {
    todayAvg: 7540,
    forecast4Days: 7380,
    expectedDiffPercent: -2.1,
    recommendation: 'SELL_NOW',
    reasonKey: 'Spinning mills in South India report adequate stock. New crop arrivals from Gujarat and Telangana entering central markets simultaneously, leading to supply pressure.',
    reasons: [
      '📦 Massive arrival surge in Rajkot and Adilabad APMCs',
      '📉 Textile yarn export orders flat across Bangladesh/Vietnam',
      '⚠️ Risk of ginning moisture penalties if stored in non-aerated sheds',
      '⚡ Good liquidity currently available across Vidarbha APMCs'
    ],
    confidence: 88,
    historical7Days: [
      { day: 'Day -3', price: 7690 },
      { day: 'Day -2', price: 7620 },
      { day: 'Day -1', price: 7580 },
      { day: 'Today', price: 7540 },
      { day: '+2 Days', price: 7460, projected: true },
      { day: '+3 Days', price: 7410, projected: true },
      { day: '+4 Days', price: 7380, projected: true }
    ]
  },
  Wheat: {
    todayAvg: 2720,
    forecast4Days: 2790,
    expectedDiffPercent: 2.6,
    recommendation: 'HOLD',
    reasonKey: 'Flour mills actively procuring Sharbati and Lokwan varieties for urban bakery chains. FCI open market sale tenders priced above base line.',
    reasons: [
      '🍞 Industrial flour miller demand steady in Pune & Mumbai',
      '🌾 Quality premium for certified moisture <11% lots',
      '🏛️ Minimum Support Price (MSP) underpinning spot bids'
    ],
    confidence: 89,
    historical7Days: [
      { day: 'Day -3', price: 2680 },
      { day: 'Day -2', price: 2690 },
      { day: 'Day -1', price: 2705 },
      { day: 'Today', price: 2720 },
      { day: '+2 Days', price: 2750, projected: true },
      { day: '+3 Days', price: 2770, projected: true },
      { day: '+4 Days', price: 2790, projected: true }
    ]
  },
  Pomegranate: {
    todayAvg: 9650,
    forecast4Days: 10400,
    expectedDiffPercent: 7.8,
    recommendation: 'HOLD',
    reasonKey: 'Bhagwa export shipments to Netherlands and GCC countries commencing this week. High Brix Grade A fruit fetching unprecedented export premiums.',
    reasons: [
      '✈️ Air cargo freight rates stabilized for Middle East exports',
      '🍓 High consumer fruit consumption during upcoming festive season',
      '🏆 Solapur APMC grading centers certifying residue-free batches'
    ],
    confidence: 93,
    historical7Days: [
      { day: 'Day -3', price: 9100 },
      { day: 'Day -2', price: 9300 },
      { day: 'Day -1', price: 9480 },
      { day: 'Today', price: 9650 },
      { day: '+2 Days', price: 9950, projected: true },
      { day: '+3 Days', price: 10200, projected: true },
      { day: '+4 Days', price: 10400, projected: true }
    ]
  },
  Grapes: {
    todayAvg: 6800,
    forecast4Days: 7150,
    expectedDiffPercent: 5.1,
    recommendation: 'HOLD',
    reasonKey: 'Europe table grape retail contracts opening. Nashik packhouses booking slots with 15% escrow deposit guarantees.',
    reasons: [
      '🍇 Thompson seedless brix levels testing >18° consistently',
      '🚢 Cold-chain container availability confirmed at Nhava Sheva'
    ],
    confidence: 90,
    historical7Days: [
      { day: 'Day -3', price: 6500 },
      { day: 'Day -2', price: 6620 },
      { day: 'Day -1', price: 6710 },
      { day: 'Today', price: 6800 },
      { day: '+2 Days', price: 6950, projected: true },
      { day: '+3 Days', price: 7050, projected: true },
      { day: '+4 Days', price: 7150, projected: true }
    ]
  },
  Tomato: {
    todayAvg: 1980,
    forecast4Days: 1720,
    expectedDiffPercent: -13.1,
    recommendation: 'SELL_NOW',
    reasonKey: 'Pimpalgaon, Narayangaon and Sangamner arrivals hitting peak harvest flush simultaneously. Heavy daily crate arrivals expected to depress spot rates.',
    reasons: [
      '🚛 Over 3,500 crates arriving daily in Narayangaon APMC',
      '⏱️ Highly perishable crop; storage risk exceeds holding gain',
      '🛒 Direct buyers offering spot cash pickup today'
    ],
    confidence: 96,
    historical7Days: [
      { day: 'Day -3', price: 2350 },
      { day: 'Day -2', price: 2200 },
      { day: 'Day -1', price: 2080 },
      { day: 'Today', price: 1980 },
      { day: '+2 Days', price: 1850, projected: true },
      { day: '+3 Days', price: 1780, projected: true },
      { day: '+4 Days', price: 1720, projected: true }
    ]
  },
  Turmeric: {
    todayAvg: 14750,
    forecast4Days: 15600,
    expectedDiffPercent: 5.8,
    recommendation: 'HOLD',
    reasonKey: 'Sangli and Nanded turmeric auctions reporting high domestic spice blender buying. Lower acreage in Telangana boosting Maharashtra crop valuation.',
    reasons: [
      '🌶️ Curcumin content >3.5% commanding record premium',
      '📦 Bulk spice exporters placing direct factory gate bids'
    ],
    confidence: 92,
    historical7Days: [
      { day: 'Day -3', price: 13900 },
      { day: 'Day -2', price: 14200 },
      { day: 'Day -1', price: 14500 },
      { day: 'Today', price: 14750 },
      { day: '+2 Days', price: 15100, projected: true },
      { day: '+3 Days', price: 15350, projected: true },
      { day: '+4 Days', price: 15600, projected: true }
    ]
  },
  Maize: {
    todayAvg: 2280,
    forecast4Days: 2350,
    expectedDiffPercent: 3.1,
    recommendation: 'HOLD',
    reasonKey: 'Poultry feed manufacturing units in Sangli and Solapur running full shifts, creating steady off-take for dried yellow maize.',
    reasons: [
      '🐣 Poultry feed demand high',
      '🌽 Starch mills active in Marathwada'
    ],
    confidence: 87,
    historical7Days: [
      { day: 'Day -3', price: 2210 },
      { day: 'Day -2', price: 2240 },
      { day: 'Day -1', price: 2260 },
      { day: 'Today', price: 2280 },
      { day: '+2 Days', price: 2310, projected: true },
      { day: '+3 Days', price: 2330, projected: true },
      { day: '+4 Days', price: 2350, projected: true }
    ]
  },
  Sugarcane: {
    todayAvg: 3350,
    forecast4Days: 3350,
    expectedDiffPercent: 0.0,
    recommendation: 'SELL_NOW',
    reasonKey: 'Sugar mills operating under statutory FRP guidelines. Crushing calendar slots allocated based on harvest maturity schedule.',
    reasons: [
      '🏭 Co-operative sugar mills in Kolhapur/Satara operating at peak crushing',
      '⚖️ Fair and Remunerative Price (FRP) fixed by Commission for Agricultural Costs'
    ],
    confidence: 98,
    historical7Days: [
      { day: 'Day -3', price: 3350 },
      { day: 'Day -2', price: 3350 },
      { day: 'Day -1', price: 3350 },
      { day: 'Today', price: 3350 },
      { day: '+2 Days', price: 3350, projected: true },
      { day: '+3 Days', price: 3350, projected: true },
      { day: '+4 Days', price: 3350, projected: true }
    ]
  }
};
