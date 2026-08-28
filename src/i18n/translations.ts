import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    portalTitle: "AgriConnect",
    portalSubtitle: "Farmer Sell & Market Intelligence Portal",
    sihBadge: "Smart India Hackathon 2026 • Agriculture & FoodTech",
    heroHeading: "Sell Your Harvest Directly at Maximum Market Price",
    heroSubheading: "AI-Powered APMC Price Forecasts • Verified Institutional Buyers • Escrow Payout Protection • Instant Transporter Dispatch",
    btnSellCrop: "List New Crop for Sale",
    btnCheckForecast: "AI Price Forecast",
    btnViewBids: "Live Buyer Bids",
    btnBookLogistics: "Logistics & Warehouses",
    btnFPOAggregation: "FPO Bulk Pool",
    
    // Ticker & Mandi
    liveApmcTicker: "Live Maharashtra APMC Rates",
    modalPrice: "Modal Price",
    arrivalsToday: "Arrivals",
    trend24h: "24h Trend",
    quintal: "Qtl",
    
    // Quick Stats
    statFarmers: "18,400+ Farmers",
    statVolume: "₹48.2 Cr Value Traded",
    statBuyers: "1,250+ Verified Buyers",
    statEscrow: "100% Escrow Guarantee",
    
    // Sell Wizard Steps
    step1Title: "Crop Details",
    step1Desc: "Crop, Quantity, Grade & Location",
    step2Title: "AI Advisory",
    step2Desc: "Price Trend & Sell Window",
    step3Title: "Buyer Bids",
    step3Desc: "Match with Verified Buyers",
    step4Title: "Escrow Contract",
    step4Desc: "Advance Lock & Financials",
    step5Title: "Logistics Booking",
    step5Desc: "Assign Truck or Cold Storage",
    step6Title: "Receipt & Gatepass",
    step6Desc: "QR Code & Digital Contract",
    
    // Step 1
    selectCrop: "Select Crop Type",
    enterQuantity: "Harvest Quantity",
    qualityGrade: "Quality Grade",
    gradeA: "Grade A (Premium / Export Quality)",
    gradeB: "Grade B (Standard Mandi Quality)",
    gradeC: "Grade C (Processing / Feed Grade)",
    harvestDate: "Harvest Date / Ready Date",
    farmLocation: "Farm Location & District",
    selectDistrict: "Select Maharashtra District",
    talukaVillage: "Taluka / Village",
    pincode: "Pincode",
    farmerDetails: "Farmer Details",
    farmerName: "Farmer Full Name",
    mobileNumber: "WhatsApp / Mobile Number",
    aadhaarDigits: "Aadhaar (Last 4 Digits)",
    uploadPhotos: "Upload Crop Photos (Optional for 10% Higher Bids)",
    
    // Step 2
    aiAdvisoryHeader: "AgriConnect AI Intelligence Engine",
    todayMandiPrice: "Today's Mandi Average",
    predicted3Days: "AI Forecast (In 4 Days)",
    recommendationLabel: "AI Recommendation",
    holdBadge: "RECOMMENDED TO HOLD",
    sellNowBadge: "RECOMMENDED TO SELL NOW",
    aiConfidence: "AI Prediction Confidence",
    marketFactors: "Key Price Drivers & Market Signals",
    
    // Step 3
    buyerMarketplaceHeader: "Real-Time Bids from Verified Wholesalers & Corporates",
    acceptBidBtn: "Accept & Lock Bid",
    counterOfferBtn: "Counter Offer",
    trustRating: "Trust Score",
    dealsCompleted: "Completed Trades",
    mandiLicense: "APMC License",
    pickupFromFarm: "Farmgate Pickup Included",
    
    // Step 4
    contractHeader: "Digital Smart Contract & Escrow Guarantee",
    grossDealValue: "Gross Harvest Deal Value",
    escrowAdvance: "Escrow Advance Locked (25%)",
    logisticsDeduction: "Estimated Transport / Freight",
    weighmentFee: "Digital APMC Weighment Fee",
    platformFee: "AgriConnect Platform Fee",
    netFarmerPayout: "Net Guaranteed Farmer Payout",
    escrowGuaranteeNote: "Funds locked safely in RBI-regulated Escrow account. Instant bank transfer upon digital weighment at farmgate.",
    acceptContractTerms: "I agree to digital smart contract terms & quality weighment standard",
    
    // Step 5
    logisticsTitle: "Instant Logistics & Storage Allocation",
    tabTrucks: "Auto-Assign Farmgate Truck",
    tabWarehouses: "Book Nearby Cold Storage / WDRA Warehouse",
    driverEta: "Driver ETA",
    freightEstimate: "Freight Estimate",
    availableSpace: "Available Capacity",
    govtSubsidy: "50% Govt Storage Subsidy Eligible",
    eNWRReady: "e-NWR Loan Eligible",
    assignTruckBtn: "Assign This Transporter",
    bookStorageBtn: "Reserve Storage Bay",
    
    // Step 6
    congratsTitle: "Crop Deal Successfully Confirmed!",
    orderIdLabel: "Digital Gatepass Order ID",
    trackStatus: "Status: Escrow Secured & Transporter Dispatched",
    scanQR: "Scan at Farmgate Weighbridge & Mandi Gate",
    smsNotificationTriggered: "Instant SMS & WhatsApp Notification Sent to Farmer",
    downloadReceipt: "Download Digital Mandi Pass (PDF)",
    shareWhatsApp: "Share Summary on WhatsApp",
    
    // FPO
    fpoTitle: "FPO Bulk Aggregation & Corporate Bidding",
    fpoSubtitle: "Pool smallholder farmer yields to command 8-15% bulk corporate premium",
    createBulkPool: "Create New 10+ Ton Bulk Pool",
    contributorTable: "Farmer Member Contributors & Payout Allocations",
    corporateRfq: "Active Corporate Procurement Demands (ITC, BigBasket, Adani)",
    poolProgress: "Aggregation Progress",
    tonnes: "Tonnes",
    
    // Actions
    btnBack: "Back",
    btnContinue: "Continue",
    btnConfirm: "Confirm & Proceed",
    btnSaveDraft: "Save Draft",
    closeModal: "Close"
  },
  mr: {
    portalTitle: "अॅग्रीकनेक्ट",
    portalSubtitle: "शेतकरी थेट विक्री आणि बाजार माहिती पोर्टल",
    sihBadge: "स्मार्ट इंडिया हॅकाथॉन २०२६ • कृषी आणि अन्न तंत्रज्ञान",
    heroHeading: "आपल्या पिकाला मिळवा थेट सर्वोच्च बाजारभाव",
    heroSubheading: "AI द्वारे कृषी उत्पन्न बाजार समिती भाव अंदाज • पडताळणी केलेले व्यापारी • सुरक्षित एस्क्रो पेमेंट • त्वरित वाहन बुकिंग",
    btnSellCrop: "नवीन पीक विक्रीसाठी नोंदवा",
    btnCheckForecast: "AI बाजारभाव अंदाज",
    btnViewBids: "व्यापाऱ्यांच्या थेट बोली",
    btnBookLogistics: "वाहतूक व शीतगृहे",
    btnFPOAggregation: "FPO एकत्रित विक्री",
    
    // Ticker & Mandi
    liveApmcTicker: "महाराष्ट्रातील थेट बाजारभाव",
    modalPrice: "सरासरी भाव",
    arrivalsToday: "आजची आवक",
    trend24h: "२४ तास कल",
    quintal: "क्विंटल",
    
    // Quick Stats
    statFarmers: "१८,४००+ शेतकरी",
    statVolume: "₹४८.२ कोटी उलाढाल",
    statBuyers: "१,२५०+ पडताळलेले खरेदीदार",
    statEscrow: "१००% एस्क्रो हमी",
    
    // Sell Wizard Steps
    step1Title: "पिकाची माहिती",
    step1Desc: "पीक, वजन, प्रत व पत्ता",
    step2Title: "AI सल्लागार",
    step2Desc: "भाव कल व विक्री सल्ला",
    step3Title: "व्यापारी बोली",
    step3Desc: "सर्वोत्तम व्यापारी निवडा",
    step4Title: "एस्क्रो करार",
    step4Desc: "अग्रिम रक्कम व हिशोब",
    step5Title: "वाहतूक व्यवस्था",
    step5Desc: "गाडी किंवा शीतगृह बुक करा",
    step6Title: "डिजिटल पावती",
    step6Desc: "QR कोड व गेटपास",
    
    // Step 1
    selectCrop: "पिकाचा प्रकार निवडा",
    enterQuantity: "उत्पादनाचे वजन",
    qualityGrade: "गुणवत्ता श्रेणी",
    gradeA: "श्रेणी A (उत्कृष्ट / निर्यात दर्जा)",
    gradeB: "श्रेणी B (चांगला बाजार दर्जा)",
    gradeC: "श्रेणी C (प्रक्रिया दर्जा)",
    harvestDate: "कापणी / उपलब्ध तारीख",
    farmLocation: "शेताचे ठिकाण व जिल्हा",
    selectDistrict: "जिल्हा निवडा",
    talukaVillage: "तालुका / गाव",
    pincode: "पिनकोड",
    farmerDetails: "शेतकऱ्याची माहिती",
    farmerName: "शेतकऱ्याचे पूर्ण नाव",
    mobileNumber: "व्हॉट्सअॅप / मोबाईल नंबर",
    aadhaarDigits: "आधार (शेवटचे ४ अंक)",
    uploadPhotos: "पिकाचे फोटो अपलोड करा (१०% जास्त बोलीसाठी)",
    
    // Step 2
    aiAdvisoryHeader: "अॅग्रीकनेक्ट AI कृषी बुद्धिमत्ता",
    todayMandiPrice: "आजचा सरासरी बाजारभाव",
    predicted3Days: "AI चा ४ दिवसांतील अंदाज",
    recommendationLabel: "AI चा सल्ला",
    holdBadge: "माल रोखून ठेवण्याचा सल्ला (भाव वाढेल)",
    sellNowBadge: "आता विक्री करण्याचा सल्ला (योग्य वेळ)",
    aiConfidence: "AI अंदाज अचूकता",
    marketFactors: "बाजारपेठेतील प्रमुख घटक",
    
    // Step 3
    buyerMarketplaceHeader: "नोंदणीकृत व्यापारी व कंपन्यांकडून थेट बोली",
    acceptBidBtn: "बोली स्वीकारा व लॉक करा",
    counterOfferBtn: "प्रति-ऑफर द्या",
    trustRating: "विश्वासार्हता रेटिंग",
    dealsCompleted: "पूर्ण झालेले व्यवहार",
    mandiLicense: "APMC परवाना क्रमांक",
    pickupFromFarm: "शेतातून माल उचलण्याची सुविधा",
    
    // Step 4
    contractHeader: "डिजिटल स्मार्ट करार व सुरक्षित एस्क्रो रक्कम",
    grossDealValue: "एकूण सौद्याचे मूल्य",
    escrowAdvance: "एस्क्रो अग्रिम रक्कम लॉक (२५%)",
    logisticsDeduction: "अंदाजे वाहतूक खर्च",
    weighmentFee: "डिजिटल वजन काटा शुल्क",
    platformFee: "पोर्टल शुल्क (शेतकऱ्यांसाठी मोफत)",
    netFarmerPayout: "शेतकऱ्याला मिळणारी निव्वळ रक्कम",
    escrowGuaranteeNote: "रक्कम थेट बँकेच्या एस्क्रो खात्यात सुरक्षित. शेतात वजन होताच तात्काळ थेट बँक खात्यात जमा.",
    acceptContractTerms: "मी डिजिटल करार आणि वजन तपासणीच्या अटी मान्य करतो",
    
    // Step 5
    logisticsTitle: "तातडीने वाहतूक किंवा साठवणूक व्यवस्था",
    tabTrucks: "शेतावर गाडी बोलवा",
    tabWarehouses: "जवळचे शीतगृह / गोदाम बुक करा",
    driverEta: "गाडी पोहोचण्याची वेळ",
    freightEstimate: "अंदाजे भाडे",
    availableSpace: "उपलब्ध जागा",
    govtSubsidy: "५०% शासकीय अनुदान पात्र",
    eNWRReady: "गोदाम पावतीवर बँक कर्ज उपलब्ध",
    assignTruckBtn: "हे वाहन बुक करा",
    bookStorageBtn: "जागा आरक्षित करा",
    
    // Step 6
    congratsTitle: "अभिनंदन! पिकाचा सौदा यशस्वीरित्या निश्चित झाला!",
    orderIdLabel: "डिजिटल गेटपास ऑर्डर क्रमांक",
    trackStatus: "स्थिती: एस्क्रो रक्कम सुरक्षित आणि वाहन पाठवले",
    scanQR: "काटा पावती आणि बाजार समिती गेटवर स्कॅन करा",
    smsNotificationTriggered: "शेतकऱ्याच्या मोबाईलवर SMS आणि WhatsApp संदेश पाठवला आहे",
    downloadReceipt: "डिजिटल पावती डाउनलोड करा (PDF)",
    shareWhatsApp: "व्हॉट्सअॅपवर शेअर करा",
    
    // FPO
    fpoTitle: "FPO शेतकरी गट एकत्रित विक्री",
    fpoSubtitle: "लहान शेतकऱ्यांचा माल एकत्र करून थेट कॉर्पोरेट कंपन्यांना ८-१५% जास्त भावात विका",
    createBulkPool: "नवीन १०+ टन लॉट तयार करा",
    contributorTable: "सहभागी शेतकरी आणि रक्कम वाटप",
    corporateRfq: "थेट कॉर्पोरेट मागणी (ITC, BigBasket, Adani)",
    poolProgress: "एकत्रीकरण प्रगती",
    tonnes: "टन",
    
    // Actions
    btnBack: "मागे",
    btnContinue: "पुढे जा",
    btnConfirm: "पुष्टी करा",
    btnSaveDraft: "मसुदा सेव्ह करा",
    closeModal: "बंद करा"
  },
  hi: {
    portalTitle: "एग्रीकनेक्ट",
    portalSubtitle: "किसान फसल बिक्री और मंडी भाव इंटेलिजेंस पोर्टल",
    sihBadge: "स्मार्ट इंडिया हैकाथॉन 2026 • कृषि एवं खाद्य प्रौद्योगिकी",
    heroHeading: "अपनी उपज को सीधे अधिकतम बाजार मूल्य पर बेचें",
    heroSubheading: "AI संचालित मंडी भाव पूर्वानुमान • सत्यापित थोक खरीदार • एस्क्रो गारंटी भुगतान • तुरंत वाहन बुकिंग",
    btnSellCrop: "नई फसल बिक्री हेतु दर्ज करें",
    btnCheckForecast: "AI भाव पूर्वानुमान",
    btnViewBids: "लाइव खरीदार बोलियां",
    btnBookLogistics: "वाहन एवं कोल्ड स्टोरेज",
    btnFPOAggregation: "FPO सामूहिक बिक्री",
    
    // Ticker & Mandi
    liveApmcTicker: "लाइव महाराष्ट्र मंडी भाव",
    modalPrice: "औसत भाव",
    arrivalsToday: "आज की आवक",
    trend24h: "24 घंटे का रुझान",
    quintal: "क्विंटल",
    
    // Quick Stats
    statFarmers: "18,400+ किसान",
    statVolume: "₹48.2 करोड़ व्यापार",
    statBuyers: "1,250+ सत्यापित खरीदार",
    statEscrow: "100% एस्क्रो सुरक्षा",
    
    // Sell Wizard Steps
    step1Title: "फसल विवरण",
    step1Desc: "फसल, मात्रा, ग्रेड और स्थान",
    step2Title: "AI सलाह",
    step2Desc: "मूल्य रुझान और बिक्री सलाह",
    step3Title: "खरीदार बोलियां",
    step3Desc: "सर्वश्रेष्ठ खरीदार चुनें",
    step4Title: "एस्क्रो अनुबंध",
    step4Desc: "अग्रिम भुगतान व गणना",
    step5Title: "लॉजिस्टिक्स बुकिंग",
    step5Desc: "ट्रक या कोल्ड स्टोरेज बुक करें",
    step6Title: "डिजिटल रसीद",
    step6Desc: "QR कोड और गेटपास",
    
    // Step 1
    selectCrop: "फसल का प्रकार चुनें",
    enterQuantity: "उत्पादन की मात्रा",
    qualityGrade: "गुणवत्ता ग्रेड",
    gradeA: "ग्रेड A (प्रीमियम / निर्यात गुणवत्ता)",
    gradeB: "ग्रेड B (मानक मंडी गुणवत्ता)",
    gradeC: "ग्रेड C (प्रोसेसिंग / मध्यम गुणवत्ता)",
    harvestDate: "कटाई / तैयार तिथि",
    farmLocation: "खेत का स्थान और जिला",
    selectDistrict: "महाराष्ट्र का जिला चुनें",
    talukaVillage: "तहसील / गांव",
    pincode: "पिनकोड",
    farmerDetails: "किसान का विवरण",
    farmerName: "किसान का पूरा नाम",
    mobileNumber: "व्हाट्सएप / मोबाइल नंबर",
    aadhaarDigits: "आधार (अंतिम 4 अंक)",
    uploadPhotos: "फसल की तस्वीरें अपलोड करें (10% अधिक बोली के लिए)",
    
    // Step 2
    aiAdvisoryHeader: "एग्रीकनेक्ट AI कृषि इंटेलिजेंस",
    todayMandiPrice: "आज का औसत मंडी भाव",
    predicted3Days: "AI 4-दिवसीय पूर्वानुमान",
    recommendationLabel: "AI अनुशंसा",
    holdBadge: "फसल रोकने की सलाह (भाव बढ़ेगा)",
    sellNowBadge: "तुरंत बेचने की सलाह (सही समय)",
    aiConfidence: "AI सटीकता विश्वास",
    marketFactors: "बाजार को प्रभावित करने वाले मुख्य कारक",
    
    // Step 3
    buyerMarketplaceHeader: "सत्यापित थोक व्यापारियों और कंपनियों से लाइव बोलियां",
    acceptBidBtn: "बोली स्वीकारें और लॉक करें",
    counterOfferBtn: "काउंटर ऑफर दें",
    trustRating: "विश्वसनीयता स्कोर",
    dealsCompleted: "सफल सौदे",
    mandiLicense: "APMC लाइसेंस",
    pickupFromFarm: "खेत से सीधी ढुलाई उपलब्ध",
    
    // Step 4
    contractHeader: "डिजिटल स्मार्ट अनुबंध व एस्क्रो गारंटी",
    grossDealValue: "कुल सौदे का मूल्य",
    escrowAdvance: "एस्क्रो अग्रिम राशि सुरक्षित (25%)",
    logisticsDeduction: "अनुमानित ढुलाई खर्च",
    weighmentFee: "डिजिटल धर्मकांटा शुल्क",
    platformFee: "पोर्टल शुल्क (किसानों के लिए निःशुल्क)",
    netFarmerPayout: "किसान को देय शुद्ध राशि",
    escrowGuaranteeNote: "राशि आरबीआई-विनियमित एस्क्रो खाते में सुरक्षित। खेत पर तौल होते ही सीधे बैंक खाते में भुगतान।",
    acceptContractTerms: "मैं डिजिटल अनुबंध और गुणवत्ता तौल शर्तों को स्वीकार करता हूँ",
    
    // Step 5
    logisticsTitle: "त्वरित परिवहन एवं भंडारण आवंटन",
    tabTrucks: "खेत पर ट्रक बुक करें",
    tabWarehouses: "निकटतम कोल्ड स्टोरेज / गोदाम बुक करें",
    driverEta: "पहुंचने का समय",
    freightEstimate: "अनुमानित भाड़ा",
    availableSpace: "उपलब्ध क्षमता",
    govtSubsidy: "50% सरकारी भंडारण सब्सिडी मान्य",
    eNWRReady: "गोदाम रसीद पर तुरंत बैंक ऋण मान्य",
    assignTruckBtn: "यह वाहन बुक करें",
    bookStorageBtn: "भंडारण स्थान आरक्षित करें",
    
    // Step 6
    congratsTitle: "बधाई! फसल का सौदा सफलतापूर्वक पक्का हो गया!",
    orderIdLabel: "डिजिटल गेटपास ऑर्डर आईडी",
    trackStatus: "स्थिति: एस्क्रो राशि सुरक्षित और वाहन रवाना",
    scanQR: "धर्मकांटे और मंडी गेट पर स्कैन करें",
    smsNotificationTriggered: "किसान के मोबाइल पर SMS और WhatsApp संदेश भेजा गया",
    downloadReceipt: "डिजिटल पावती डाउनलोड करें (PDF)",
    shareWhatsApp: "व्हाट्सएप पर साझा करें",
    
    // FPO
    fpoTitle: "FPO सामूहिक फसल संग्रहण व कॉर्पोरेट नीलामी",
    fpoSubtitle: "छोटे किसानों की उपज को मिलाकर बड़े 10+ टन लॉट में कॉर्पोरेट कंपनियों को 8-15% अधिक दाम पर बेचें",
    createBulkPool: "नया 10+ टन लॉट बनाएं",
    contributorTable: "सहभागी किसान और भुगतान विभाजन",
    corporateRfq: "सक्रिय कॉर्पोरेट मांग (ITC, BigBasket, Adani)",
    poolProgress: "एकत्रीकरण प्रगति",
    tonnes: "टन",
    
    // Actions
    btnBack: "पीछे",
    btnContinue: "आगे बढ़ें",
    btnConfirm: "पुष्टि करें",
    btnSaveDraft: "ड्राफ्ट सेव करें",
    closeModal: "बंद करें"
  }
};
