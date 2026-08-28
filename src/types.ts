export type Language = 'en' | 'mr' | 'hi';

export type CropType = 
  | 'Onion' 
  | 'Soybean' 
  | 'Cotton' 
  | 'Wheat' 
  | 'Pomegranate' 
  | 'Grapes' 
  | 'Tomato' 
  | 'Turmeric' 
  | 'Maize' 
  | 'Sugarcane';

export type QualityGrade = 'Grade A' | 'Grade B' | 'Grade C';

export interface APMCPriceItem {
  id: string;
  mandi: string;
  district: string;
  crop: CropType;
  cropLocalName: {
    mr: string;
    hi: string;
    en: string;
  };
  minPrice: number; // in ₹/quintal
  maxPrice: number;
  modalPrice: number;
  dailyChange: number; // percentage (+2.4% or -1.8%)
  trend: 'up' | 'down' | 'stable';
  arrivalsTonnes: number;
  lastUpdated: string;
}

export interface BuyerBid {
  id: string;
  buyerName: string;
  companyName: string;
  buyerType: 'Corporate Retailer' | 'Exporters Group' | 'Food Processor' | 'Mandi Wholesaler' | 'FPO Federation';
  location: string;
  district: string;
  verified: boolean;
  mandiLicense: string;
  rating: number; // e.g. 4.9
  completedDeals: number;
  bidPricePerQuintal: number;
  totalLotOffer: number;
  paymentTerms: string;
  pickupType: 'Farmgate Pickup' | 'Mandi Delivery';
  validForHours: number;
  buyerAvatar: string;
}

export interface TransporterOption {
  id: string;
  transporterName: string;
  vehicleType: 'Mahindra Bolero Maxi Truck (1.5T)' | 'Tata 407 (3.5T)' | 'Eicher Pro 14ft (7T)' | 'Ashok Leyland 10-Wheeler (16T)' | 'Reefer Cold Van (5T)';
  capacityTonnes: number;
  driverName: string;
  driverPhone: string;
  rating: number;
  completedTrips: number;
  ratePerKm: number;
  estimatedFreight: number;
  etaMinutes: number;
  currentLocation: string;
  gpsTracked: boolean;
}

export interface WarehouseOption {
  id: string;
  name: string;
  type: 'Cold Storage' | 'WDRA Accredited Dry Warehouse' | 'Silo Storage' | 'MSWC State Warehouse';
  location: string;
  district: string;
  distanceKm: number;
  totalCapacityTonnes: number;
  availableSpaceTonnes: number;
  occupancyPercentage: number;
  dailyRatePerQuintal: number;
  subsidyEligible: boolean; // Maharashtra Govt 50% storage subsidy
  eNWRReady: boolean; // Electronic Negotiable Warehouse Receipt for bank loans
  temperatureControlled: boolean;
  contactNumber: string;
}

export interface CropListingDraft {
  crop: CropType;
  quantity: number;
  unit: 'Quintals' | 'Tons';
  harvestDate: string;
  grade: QualityGrade;
  district: string;
  taluka: string;
  pincode: string;
  farmerName: string;
  farmerPhone: string;
  farmerAadhaarLast4: string;
  photos: string[];
  expectedBasePrice: number;
}

export interface DealContract {
  orderId: string;
  crop: CropType;
  quantityQuintals: number;
  grade: QualityGrade;
  selectedBid: BuyerBid;
  grossDealValue: number;
  escrowAdvanceLocked: number; // 25% locked in Escrow
  transportCost: number;
  weighmentCharges: number;
  platformServiceFee: number; // 0% subsidized for farmers
  netFarmerPayout: number;
  logisticsChoice: 'instant_transporter' | 'warehouse_storage' | 'self_arranged';
  selectedTransporter?: TransporterOption;
  selectedWarehouse?: WarehouseOption;
  timestamp: string;
  status: 'Escrow Locked' | 'Truck Assigned' | 'In Transit' | 'Weighed & Completed';
  qrPayload: string;
}

export interface FarmerContributor {
  id: string;
  name: string;
  village: string;
  phone: string;
  allocatedTonnage: number; // in Tonnes
  grade: QualityGrade;
  moisturePercentage: number;
  bankAccountLast4: string;
  sharePercentage: number;
  calculatedPayout: number;
  status: 'Verified' | 'Pledged' | 'Paid';
}

export interface FPOBulkLot {
  id: string;
  fpoName: string;
  district: string;
  crop: CropType;
  targetLotSizeTonnes: number;
  currentPooledTonnes: number;
  minPricePerTon: number;
  corporateBuyerTarget: string;
  status: 'Open for Aggregation' | 'Lot Sealed & Under Bidding' | 'Contract Awarded';
  contributors: FarmerContributor[];
  createdDate: string;
  deadlineDate: string;
}
