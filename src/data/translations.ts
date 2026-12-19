import { Language, PaymentMethodType, PropertyCategory, PropertyStatus, WardKey } from '../types';

export interface TranslationDictionary {
  brand: {
    title: string;
    subtitle: string;
    cloudSynced: string;
  };
  nav: {
    portal: string;
    vault: string;
    admin: string;
    impact: string;
    railLabels: {
      portal: string;
      vault: string;
      admin: string;
      impact: string;
    };
    keyboardHint: string;
  };
  enums: {
    status: Record<PropertyStatus, string>;
    category: Record<PropertyCategory, string>;
    wards: Record<WardKey, string>;
    wardShort: Record<WardKey, string>;
    methods: Record<PaymentMethodType, string>;
  };
  portal: {
    eyebrow: string;
    heroTitle: string;
    heroSubtext: string;
    lookupLabel: string;
    lookupPlaceholder: string;
    lookupCta: string;
    quickDemoLabel: string;
    demoChips: {
      overdue: string;
      pending: string;
      paid: string;
    };
    notFoundPrefix: string;
    notFoundHint: string;
    bondEyebrow: string;
    verifiedSeal: string;
    ownerLabel: string;
    jurisdictionLabel: string;
    assessmentClassLabel: string;
    ledgerStatusLabel: string;
    totalPayableLabel: string;
    openInspectorCta: string;
    monthsOverdueSuffix: string;
    zeroBalanceLabel: string;
    inspector: {
      eyebrow: string;
      fyTag: string;
      verifiedLedgerBadge: string;
      propertyIdLabel: string;
      wardLabel: string;
      areaLabel: string;
      aadhaarLabel: string;
      sqFtUnit: string;
      statementEyebrow: string;
      statementTitle: string;
      scheduleTag: string;
      baseTaxTitle: string;
      baseTaxDesc: string;
      cessTitle: string;
      cessDesc: string;
      penaltyTitle: string;
      penaltyFormulaPrefix: string;
      penaltyFormulaMonths: string;
      penaltyZeroDesc: string;
      grandTotalPayable: string;
      grandTotalSettled: string;
      deadlineHint: string;
      settledHint: string;
      historyTitle: string;
      historyCountLabel: string;
      historyEmpty: string;
      colFiscalYear: string;
      colReceiptHash: string;
      colSettledOn: string;
      colMethod: string;
      colStatus: string;
      colAmount: string;
      settlementEyebrow: string;
      settlementTitle: string;
      settlementPropertyPrefix: string;
      netPayableLabel: string;
      netBalanceLabel: string;
      proceedToVaultCta: string;
      viewReceiptCta: string;
      zeroFeeNote: string;
    };
    protocol: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: { num: string; title: string; desc: string }[];
    };
    comparison: {
      eyebrow: string;
      title: string;
      legacyTitle: string;
      legacyBadge: string;
      legacyPoints: string[];
      digitalTitle: string;
      digitalBadge: string;
      digitalPoints: string[];
    };
    estimator: {
      eyebrow: string;
      title: string;
      subtitle: string;
      sliderLabel: string;
      householdsUnit: string;
      projectedLabel: string;
      perYearSuffix: string;
      perHouseholdLabel: string;
      perHouseholdValue: string;
      hoursReclaimedLabel: string;
      hoursUnit: string;
    };
  };
  vault: {
    sandboxTitle: string;
    sandboxDesc: string;
    propertySwitcherLabel: string;
    doublePayTitle: string;
    doublePayDesc: string;
    terminalEyebrow: string;
    terminalTitle: string;
    tabQr: string;
    tabUpi: string;
    tabCard: string;
    qrScanHint: string;
    merchantLabel: string;
    upiHandleLabel: string;
    upiValidHint: string;
    upiInvalidHint: string;
    cardNumberLabel: string;
    cardExpiryLabel: string;
    cardCvvLabel: string;
    cardInvalidHint: string;
    authorizePayPrefix: string;
    paymentAuthorizedLabel: string;
    overlay: {
      eyebrow: string;
      title: string;
      steps: [string, string, string];
    };
    receipt: {
      govHeader: string;
      title: string;
      subtitle: string;
      badgeSettled: string;
      badgeProvisional: string;
      txnHashLabel: string;
      timestampLabel: string;
      propertyIdLabel: string;
      assesseeLabel: string;
      wardLabel: string;
      methodLabel: string;
      baseTaxLabel: string;
      cessLabel: string;
      penaltyLabel: string;
      totalSettledLabel: string;
      totalPayableLabel: string;
      signedByLine1: string;
      signedByLine2: string;
      auditStamp: string;
      downloadBtn: string;
      printBtn: string;
    };
  };
  admin: {
    eyebrow: string;
    title: string;
    resetBtn: string;
    registerBtn: string;
    kpiDemandTitle: string;
    kpiDemandSubPrefix: string;
    kpiDemandSubSuffix: string;
    kpiCollectedTitle: string;
    kpiCollectedSubSuffix: string;
    kpiPendingTitle: string;
    kpiOverdueSuffix: string;
    kpiComplianceTitle: string;
    kpiComplianceSub: string;
    barChartTitle: string;
    barChartSub: string;
    legendCollected: string;
    legendPending: string;
    donutTitle: string;
    donutSubSuffix: string;
    donutCenterLabel: string;
    filterAll: string;
    searchPlaceholder: string;
    colPropertyId: string;
    colOwner: string;
    colWard: string;
    colCategory: string;
    colStatus: string;
    colPayable: string;
    colActions: string;
    defaulterBadge: string;
    sendNoticeBtn: string;
    noticeDispatchedBadge: string;
    receiptBtn: string;
    emptyTable: string;
    modal: {
      eyebrow: string;
      title: string;
      propertyIdLabel: string;
      aadhaarLabel: string;
      ownerLabel: string;
      ownerPlaceholder: string;
      wardLabel: string;
      areaLabel: string;
      categoryLabel: string;
      statusLabel: string;
      overdueMonthsLabel: string;
      previewBase: string;
      previewCess: string;
      previewPenalty: string;
      previewTotal: string;
      cancelBtn: string;
      submitBtn: string;
      errIdRequired: string;
      errIdDuplicate: string;
      errOwnerRequired: string;
      errAadhaarInvalid: string;
    };
  };
  impact: {
    baselineEyebrow: string;
    baselineTitle: string;
    stat1Caption: string;
    stat1Source: string;
    stat2Caption: string;
    stat2Source: string;
    stat3Caption: string;
    stat3Source: string;
    feasibilityEyebrow: string;
    feasibilityTitle: string;
    pillars: { eyebrow: string; title: string; desc: string }[];
    roadmapEyebrow: string;
    roadmapTitle: string;
    weeks: { tag: string; title: string; desc: string }[];
    sdgs: { code: string; title: string; desc: string }[];
    creditsEyebrow: string;
    institutionName: string;
    departmentLine: string;
    locationLine: string;
    affiliationLine: string;
    courseBadge: string;
    projectTitleLabel: string;
    projectTitleValue: string;
    teamHeading: string;
    guidesHeading: string;
    guide1Role: string;
    guide2Role: string;
  };
  toasts: {
    paymentSuccessPrefix: string;
    alreadyPaid: string;
    invalidUpi: string;
    invalidCard: string;
    receiptDownloadedPrefix: string;
    noticeDispatchedPrefix: string;
    propertyRegisteredPrefix: string;
    demoReset: string;
  };
  aiGuide: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    quickQuestions: [string, string, string];
    inputPlaceholder: string;
    sendBtn: string;
    thinking: string;
    offlineTag: string;
    contextPrefix: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      title: 'GRAMA NIDHI',
      subtitle: 'SOVEREIGN DIGITAL HOUSE TAX PORTAL',
      cloudSynced: 'Cloud Ledger Synced',
    },
    nav: {
      portal: 'Citizen Portal',
      vault: 'Payment Vault',
      admin: 'Admin Dashboard',
      impact: 'Impact & Credits',
      railLabels: {
        portal: 'Citizen Portal',
        vault: 'Payment Vault',
        admin: 'Admin DCB',
        impact: 'Impact & SDG',
      },
      keyboardHint: 'Use ← → to switch tabs',
    },
    enums: {
      status: {
        PAID: 'Paid',
        PENDING: 'Pending',
        OVERDUE: 'Overdue',
      },
      category: {
        Residential: 'Residential',
        Commercial: 'Commercial',
      },
      wards: {
        ward1: 'Ward 1, Chikkaballapur',
        ward2: 'Ward 2, Nandi Cross',
        ward3: 'Ward 3, Agalagurki',
        ward4: 'Ward 4, Muddenahalli',
      },
      wardShort: {
        ward1: 'Ward 1',
        ward2: 'Ward 2',
        ward3: 'Ward 3',
        ward4: 'Ward 4',
      },
      methods: {
        'UPI QR': 'UPI QR',
        'UPI ID': 'UPI ID',
        Card: 'Debit / Credit Card',
      },
    },
    portal: {
      eyebrow: 'DIGITAL PUBLIC INFRASTRUCTURE • ZERO QUEUES • 24/7 ACCESS',
      heroTitle: 'Modernizing Gram Panchayat House Tax. Effortlessly.',
      heroSubtext:
        'Eliminate physical Panchayat office queues, manual paper register errors, and forfeited daily wages. Inspect your Chikkaballapur e-Khata property assessment and settle house tax digitally in under ninety seconds.',
      lookupLabel: 'Property ID or Aadhaar Last 4 Digits',
      lookupPlaceholder: 'e.g. SJC-2026-004 or 9053',
      lookupCta: 'Inspect Dues →',
      quickDemoLabel: 'Quick Demo:',
      demoChips: {
        overdue: 'Overdue: SJC-2026-004',
        pending: 'Pending: SJC-2026-002',
        paid: 'Paid: SJC-2026-001',
      },
      notFoundPrefix: 'No e-Khata record matched',
      notFoundHint: 'Try SJC-2026-004, SJC-2026-002, SJC-2026-001, or Aadhaar suffix 9053.',
      bondEyebrow: 'DIGITAL e-KHATA PROPERTY BOND',
      verifiedSeal: 'Verified Seal',
      ownerLabel: 'Property Owner',
      jurisdictionLabel: 'Jurisdiction',
      assessmentClassLabel: 'Assessment Class',
      ledgerStatusLabel: 'Ledger Status',
      totalPayableLabel: 'Total Payable (Incl. Cess & Penalty)',
      openInspectorCta: 'Inspect Statement',
      monthsOverdueSuffix: 'Months Overdue',
      zeroBalanceLabel: 'Zero Arrears',
      inspector: {
        eyebrow: 'CITIZEN PROPERTY ASSESSMENT & DUES INSPECTOR',
        fyTag: 'FY 2026–2027 ASSESSMENT',
        verifiedLedgerBadge: 'Verified e-Khata Ledger',
        propertyIdLabel: 'Property ID',
        wardLabel: 'Chikkaballapur Ward',
        areaLabel: 'Built-Up Area',
        aadhaarLabel: 'Masked Aadhaar',
        sqFtUnit: 'sq. ft.',
        statementEyebrow: 'DETERMINISTIC BILLING',
        statementTitle: 'Automated Tax & Penalty Statement',
        scheduleTag: 'e-KHATA SCHEDULE II',
        baseTaxTitle: 'Base House Tax (FY 2026–2027)',
        baseTaxDesc: 'Formula: Built-up area × statutory slab rate (₹1.2/sq.ft Residential · ₹2.4/sq.ft Commercial)',
        cessTitle: '5% Sanitation & Water Cess',
        cessDesc: 'Statutory Gram Panchayat civic maintenance levy (5% of Base Tax)',
        penaltyTitle: 'Automated 2% Monthly Late Penalty',
        penaltyFormulaPrefix: 'Formula: Base Tax × 2% ×',
        penaltyFormulaMonths: 'months overdue',
        penaltyZeroDesc: 'Zero arrears — no late penalty applicable for this property',
        grandTotalPayable: 'Grand Total Payable',
        grandTotalSettled: 'FY 2026–2027 Settled Amount',
        deadlineHint: 'Settle via UPI or Card to stop further 2% monthly penalty accrual',
        settledHint: 'Settled in full on the Chikkaballapur digital treasury ledger',
        historyTitle: 'Multi-Year Payment History',
        historyCountLabel: 'Recorded Settlements',
        historyEmpty: 'No prior fiscal settlements recorded yet for this e-Khata property.',
        colFiscalYear: 'Fiscal Year',
        colReceiptHash: 'Receipt Hash',
        colSettledOn: 'Settled On',
        colMethod: 'Channel',
        colStatus: 'Status',
        colAmount: 'Amount',
        settlementEyebrow: 'TREASURY SETTLEMENT',
        settlementTitle: 'Settlement Summary',
        settlementPropertyPrefix: 'Property:',
        netPayableLabel: 'Net Payable',
        netBalanceLabel: 'Net Balance Due',
        proceedToVaultCta: 'Proceed to Payment Vault →',
        viewReceiptCta: 'View Official e-Receipt →',
        zeroFeeNote: 'Zero convenience fee • Instant e-Khata voucher',
      },
      protocol: {
        eyebrow: 'CITIZEN WORKFLOW',
        title: 'Four-Stage Digital Protocol',
        subtitle:
          'Engineered for low-friction rural adoption across Chikkaballapur Gram Panchayats with instant cryptographic verification.',
        steps: [
          {
            num: '01',
            title: 'Property Lookup',
            desc: 'Query e-Khata records instantly using Property ID or masked Aadhaar last 4 digits.',
          },
          {
            num: '02',
            title: 'Automated Assessment',
            desc: 'Transparent base house tax, 5% sanitation cess, and formulaic 2% monthly penalty math.',
          },
          {
            num: '03',
            title: 'Instant UPI Settlement',
            desc: 'Zero-fee BHIM/UPI QR, UPI ID, or Card checkout into the Panchayat digital ledger.',
          },
          {
            num: '04',
            title: 'Verifiable e-Receipt',
            desc: 'Tamper-evident official voucher with unique TXN hash and printable treasury seal.',
          },
        ],
      },
      comparison: {
        eyebrow: 'STRUCTURAL SHIFT',
        title: 'Legacy Paper Registers vs. Grama Nidhi Digital Workflow',
        legacyTitle: 'Legacy Paper Registers',
        legacyBadge: 'Manual Overhead',
        legacyPoints: [
          'Half-day travel to Panchayat office resulting in ₹500–₹800 daily wage loss.',
          'Opaque manual penalty math, deteriorating ledger books, and lost carbon receipts.',
          'Zero real-time Demand, Collection & Balance (DCB) visibility and 15–20% overhead.',
        ],
        digitalTitle: 'Grama Nidhi Digital Workflow',
        digitalBadge: 'Verified Protocol',
        digitalPoints: [
          '24/7 citizen self-service in English, Kannada, and Hindi from any mobile browser.',
          'Deterministic 5% cess & 2% monthly penalty math with instant verifiable e-Receipt.',
          'Live ward-level DCB analytics and instant chronic defaulter digital notice dispatch.',
        ],
      },
      estimator: {
        eyebrow: 'CITIZEN ECONOMIC IMPACT',
        title: 'Household Wage-Savings Estimator',
        subtitle:
          'Model annual community savings across Chikkaballapur wards by eliminating in-person Panchayat visits, transit fares, and forfeited daily agricultural or trade wages.',
        sliderLabel: 'Households Settling Digitally',
        householdsUnit: 'Households',
        projectedLabel: 'Projected Community Wage & Transit Saved',
        perYearSuffix: '/ yr',
        perHouseholdLabel: 'Per Household',
        perHouseholdValue: '₹650 saved',
        hoursReclaimedLabel: 'Work Hours Reclaimed',
        hoursUnit: 'hrs',
      },
    },
    vault: {
      sandboxTitle: 'Sandbox Simulation — Community Prototype',
      sandboxDesc:
        'Demonstrates end-to-end digital settlement for SJCIT 1BCP308; live state deployment integrates Karnataka Khajane-II treasury APIs and UIDAI Aadhaar eKYC.',
      propertySwitcherLabel: 'Property Switcher:',
      doublePayTitle: 'Double-Pay Guard Active — Already Settled',
      doublePayDesc:
        'This e-Khata property is marked PAID for FY 2026–2027. Duplicate settlement is locked; download or print the verified Official e-Receipt below.',
      terminalEyebrow: 'SOVEREIGN PAYMENT TERMINAL',
      terminalTitle: 'Authorize Settlement',
      tabQr: 'UPI QR',
      tabUpi: 'UPI ID',
      tabCard: 'Debit / Credit Card',
      qrScanHint: 'Scan with BHIM, PhonePe, or Google Pay • Merchant:',
      merchantLabel: 'chikkaballapur.gp@sbi',
      upiHandleLabel: 'Enter Verified UPI Handle',
      upiValidHint: 'Valid UPI format — ready for sandbox collect request',
      upiInvalidHint: 'Enter a valid UPI ID (e.g. name@okaxis)',
      cardNumberLabel: 'RuPay / Debit / Credit Card Number',
      cardExpiryLabel: 'Expiry (MM/YY)',
      cardCvvLabel: 'CVV',
      cardInvalidHint: 'Enter a 16-digit card number, valid MM/YY expiry, and 3-digit CVV.',
      authorizePayPrefix: 'Authorize & Pay',
      paymentAuthorizedLabel: 'Payment Authorized ✓',
      overlay: {
        eyebrow: 'SOVEREIGN TREASURY VERIFICATION',
        title: 'Authorizing Digital Settlement',
        steps: [
          'Validating e-Khata assessment hash & cess ledger',
          'Confirming sandbox UPI/NPCI settlement token',
          'Stamping immutable Chikkaballapur GP e-Receipt',
        ],
      },
      receipt: {
        govHeader: 'GOVERNMENT OF KARNATAKA • CHIKKABALLAPUR',
        title: 'Official Gram Panchayat e-Receipt',
        subtitle: 'e-Khata Digital Treasury Voucher',
        badgeSettled: 'Settled & Verified',
        badgeProvisional: 'Provisional Preview',
        txnHashLabel: 'Transaction Hash',
        timestampLabel: 'Timestamp',
        propertyIdLabel: 'Property ID',
        assesseeLabel: 'Assessee',
        wardLabel: 'Ward Jurisdiction',
        methodLabel: 'Settlement Mode',
        baseTaxLabel: 'Base House Tax',
        cessLabel: '5% Sanitation & Water Cess',
        penaltyLabel: 'Late Penalty (2% / mo)',
        totalSettledLabel: 'Total Settled',
        totalPayableLabel: 'Total Payable',
        signedByLine1: 'Digitally signed by',
        signedByLine2: 'Chikkaballapur GP Ledger',
        auditStamp: 'VERIFIED TREASURY VOUCHER',
        downloadBtn: 'Download .html Voucher',
        printBtn: 'Print Official Voucher',
      },
    },
    admin: {
      eyebrow: 'PANCHAYAT REVENUE COMMAND • CHIKKABALLAPUR',
      title: 'Real-Time Demand, Collection & Balance',
      resetBtn: 'Reset Demo Data',
      registerBtn: '+ Register Property',
      kpiDemandTitle: 'Total Tax Demand (FY 26–27)',
      kpiDemandSubPrefix: 'Across',
      kpiDemandSubSuffix: 'assessed properties',
      kpiCollectedTitle: 'Total Revenue Collected',
      kpiCollectedSubSuffix: 'properties settled',
      kpiPendingTitle: 'Pending Arrears & Overdue',
      kpiOverdueSuffix: 'Overdue Defaulters',
      kpiComplianceTitle: 'Collection Compliance Rate',
      kpiComplianceSub: '+14.2% vs. paper registers',
      barChartTitle: 'Ward-Wise Collection vs. Pending Arrears',
      barChartSub: 'Chikkaballapur Wards 1–4 (INR ₹)',
      legendCollected: 'Collected',
      legendPending: 'Pending / Overdue',
      donutTitle: 'Portfolio Compliance Mix',
      donutSubSuffix: 'Registered e-Khata Properties',
      donutCenterLabel: 'COLLECTED',
      filterAll: 'All',
      searchPlaceholder: 'Search Property ID, owner, or ward...',
      colPropertyId: 'Property ID',
      colOwner: 'Owner Name',
      colWard: 'Ward',
      colCategory: 'Class',
      colStatus: 'Status',
      colPayable: 'Payable',
      colActions: 'Actions',
      defaulterBadge: 'Defaulter',
      sendNoticeBtn: 'Send Digital Notice',
      noticeDispatchedBadge: 'Notice Dispatched ✓',
      receiptBtn: 'e-Receipt',
      emptyTable: 'No properties match the active filter or search term.',
      modal: {
        eyebrow: 'e-KHATA ASSESSMENT REGISTRY',
        title: 'Register New Property Assessment',
        propertyIdLabel: 'Property ID',
        aadhaarLabel: 'Aadhaar Last 4 Digits',
        ownerLabel: 'Owner Full Name',
        ownerPlaceholder: 'e.g. Mahesh Babu R',
        wardLabel: 'Chikkaballapur Ward',
        areaLabel: 'Built-Up Area (sq. ft.)',
        categoryLabel: 'Property Category',
        statusLabel: 'Initial Ledger Status',
        overdueMonthsLabel: 'Months Overdue (2% / mo)',
        previewBase: 'Base Tax',
        previewCess: '5% Cess',
        previewPenalty: 'Penalty',
        previewTotal: 'Computed Demand',
        cancelBtn: 'Cancel',
        submitBtn: 'Commit to e-Khata Ledger',
        errIdRequired: 'Enter a valid Property ID.',
        errIdDuplicate: 'Property ID already exists in the ledger.',
        errOwnerRequired: 'Enter the property owner name.',
        errAadhaarInvalid: 'Enter exact 4-digit Aadhaar suffix.',
      },
    },
    impact: {
      baselineEyebrow: 'EMPIRICAL POLICY BASELINE',
      baselineTitle: 'Research Impact & Rural Digital Readiness',
      stat1Caption: 'Average Gram Panchayat Own Tax Revenue share (₹21,000/yr avg.)',
      stat1Source: 'Reserve Bank of India (RBI 2024)',
      stat2Caption: 'Projected collection overhead reduction',
      stat2Source: 'Via automated UPI & e-Khata DCB reconciliation',
      stat3Caption: 'Rural Indian internet users',
      stat3Source: 'Confirming UPI readiness across Karnataka Panchayats',
      feasibilityEyebrow: 'SYSTEM EVALUATION',
      feasibilityTitle: 'Three-Pillar Feasibility Study',
      pillars: [
        {
          eyebrow: 'ECONOMIC FEASIBILITY',
          title: 'Zero-Cost Citizen Settlement',
          desc: 'Eliminates paper printing, physical ledger storage, and daily wage loss while directly expanding Gram Panchayat own-source revenue.',
        },
        {
          eyebrow: 'TECHNICAL FEASIBILITY',
          title: 'Lightweight Cloud & UPI Architecture',
          desc: 'Operates cleanly on 4G mobile browsers with deterministic cess/penalty calculation, cryptographic hashes, and Khajane-II readiness.',
        },
        {
          eyebrow: 'OPERATIONAL FEASIBILITY',
          title: 'Trilingual Civic Accessibility',
          desc: 'Native English, Kannada, and Hindi interfaces ensure Panchayat Bill Collectors and rural citizens adopt the portal effortlessly.',
        },
      ],
      roadmapEyebrow: 'COMMUNITY PROJECT TIMELINE',
      roadmapTitle: '4-Week Execution Roadmap',
      weeks: [
        {
          tag: 'WEEK 01',
          title: 'Field Survey & e-Khata Audit',
          desc: 'Baseline interviews with Chikkaballapur Gram Panchayat staff and rural taxpayers.',
        },
        {
          tag: 'WEEK 02',
          title: 'Tax Engine & Ledger Schema',
          desc: 'Codifying slab rates, 5% sanitation cess, 2% monthly penalty, and DCB state sync.',
        },
        {
          tag: 'WEEK 03',
          title: 'UPI Sandbox & e-Receipt',
          desc: 'Building QR checkout, trilingual localization, and printable treasury vouchers.',
        },
        {
          tag: 'WEEK 04',
          title: 'Pilot Validation & 1BCP308 Report',
          desc: 'Usability validation across sample Chikkaballapur wards and academic documentation.',
        },
      ],
      sdgs: [
        {
          code: 'UN SDG 9',
          title: 'Industry, Innovation & Infrastructure',
          desc: 'Resilient rural digital public infrastructure connecting Gram Panchayats to India’s UPI rails.',
        },
        {
          code: 'UN SDG 11',
          title: 'Sustainable Cities & Communities',
          desc: 'Strengthens local sanitation and drinking water funding through predictable house tax revenue.',
        },
        {
          code: 'UN SDG 16',
          title: 'Peace, Justice & Strong Institutions',
          desc: 'Accountable, tamper-evident civic ledgers with zero-leakage digital receipts for every household.',
        },
      ],
      creditsEyebrow: 'INSTITUTIONAL ATTRIBUTION',
      institutionName: 'SJC Institute of Technology (SJCIT)',
      departmentLine: 'Dept. of Information Science & Engineering',
      locationLine: 'Chikkaballapur - 562 101, Karnataka',
      affiliationLine: 'Autonomous under VTU Belagavi',
      courseBadge: 'Community Project • 1BCP308 • Topic #21 • AY 2026–2027',
      projectTitleLabel: 'Project Title',
      projectTitleValue: 'House Tax Collection through Digital Media',
      teamHeading: 'PRESENTING TEAM',
      guidesHeading: 'PROJECT GUIDES',
      guide1Role: 'Associate Professor, Dept. of ISE, SJCIT',
      guide2Role: 'Assistant Professor, Dept. of ISE, SJCIT',
    },
    toasts: {
      paymentSuccessPrefix: 'Settlement authorized! Official Voucher issued:',
      alreadyPaid: 'This property is already marked PAID for FY 2026–2027.',
      invalidUpi: 'Please enter a valid UPI handle (e.g. name@okaxis).',
      invalidCard: 'Please verify card number, expiry, and CVV.',
      receiptDownloadedPrefix: 'Downloaded Official e-Receipt:',
      noticeDispatchedPrefix: 'Digital SMS & e-Notice dispatched to',
      propertyRegisteredPrefix: 'Registered in Chikkaballapur e-Khata ledger:',
      demoReset: 'Demo ledger restored to initial 10-property FY 2026–27 snapshot.',
    },
    aiGuide: {
      buttonLabel: 'Civic AI Guide',
      title: 'Grama Nidhi Civic AI Guide',
      subtitle: 'Tax math, e-Khata rules & UPI guidance',
      welcome:
        'Namaskara. I can explain your active property tax breakdown, 5% sanitation cess, 2% monthly penalty formula, or sandbox UPI e-Receipt workflow.',
      quickQuestions: [
        'Explain my current tax & penalty breakdown',
        'How is the 5% sanitation cess calculated?',
        'Is this UPI payment real or a sandbox?',
      ],
      inputPlaceholder: 'Ask about house tax, cess, or e-Receipt...',
      sendBtn: 'Send',
      thinking: 'Reviewing e-Khata ledger...',
      offlineTag: 'Offline Civic Rules Engine',
      contextPrefix: 'Active Property:',
    },
  },
  kn: {
    brand: {
      title: 'ಗ್ರಾಮ ನಿಧಿ',
      subtitle: 'ಡಿಜಿಟಲ್ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಮನೆ ತೆರಿಗೆ ಪೋರ್ಟಲ್',
      cloudSynced: 'ಕ್ಲೌಡ್ ಲೆಡ್ಜರ್ ಸಿಂಕ್ ಆಗಿದೆ',
    },
    nav: {
      portal: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್',
      vault: 'ಪಾವತಿ ವಾಲ್ಟ್',
      admin: 'ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      impact: 'ಪ್ರಭಾವ ಮತ್ತು ಕ್ರೆಡಿಟ್ಸ್',
      railLabels: {
        portal: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್',
        vault: 'ಪಾವತಿ ವಾಲ್ಟ್',
        admin: 'ಆಡಳಿತ ಡಿಸಿಬಿ',
        impact: 'ಪ್ರಭಾವ ಮತ್ತು ಎಸ್‌ಡಿಜಿ',
      },
      keyboardHint: 'ಟ್ಯಾಬ್ ಬದಲಾಯಿಸಲು ← → ಬಳಸಿ',
    },
    enums: {
      status: {
        PAID: 'ಪಾವತಿಸಲಾಗಿದೆ',
        PENDING: 'ಬಾಕಿ ಇದೆ',
        OVERDUE: 'ಅವಧಿ ಮೀರಿದೆ',
      },
      category: {
        Residential: 'ವಸತಿ',
        Commercial: 'ವಾಣಿಜ್ಯ',
      },
      wards: {
        ward1: 'ವಾರ್ಡ್ 1, ಚಿಕ್ಕಬಳ್ಳಾಪುರ',
        ward2: 'ವಾರ್ಡ್ 2, ನಂದಿ ಕ್ರಾಸ್',
        ward3: 'ವಾರ್ಡ್ 3, ಅಗಲಗುರ್ಕಿ',
        ward4: 'ವಾರ್ಡ್ 4, ಮುದ್ದೇನಹಳ್ಳಿ',
      },
      wardShort: {
        ward1: 'ವಾರ್ಡ್ 1',
        ward2: 'ವಾರ್ಡ್ 2',
        ward3: 'ವಾರ್ಡ್ 3',
        ward4: 'ವಾರ್ಡ್ 4',
      },
      methods: {
        'UPI QR': 'ಯುಪಿಐ ಕ್ಯೂಆರ್',
        'UPI ID': 'ಯುಪಿಐ ಐಡಿ',
        Card: 'ಡೆಬಿಟ್ / ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      },
    },
    portal: {
      eyebrow: 'ಡಿಜಿಟಲ್ ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ • ಸರತಿ ಸಾಲಿಲ್ಲ • 24/7 ಸೇವೆ',
      heroTitle: 'ಗ್ರಾಮ ಪಂಚಾಯತ್ ಮನೆ ತೆರಿಗೆ ಪಾವತಿ ಈಗ ಸರಳ ಮತ್ತು ಪಾರದರ್ಶಕ.',
      heroSubtext:
        'ಪಂಚಾಯತ್ ಕಚೇರಿ ಸರತಿ ಸಾಲು, ಹಸ್ತಚಾಲಿತ ಪುಸ್ತಕದ ದೋಷಗಳು ಮತ್ತು ದಿನಗೂಲಿ ನಷ್ಟವನ್ನು ತಪ್ಪಿಸಿ. ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಇ-ಖಾತಾ ಆಸ್ತಿ ತೆರಿಗೆಯನ್ನು ಪರಿಶೀಲಿಸಿ 90 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಡಿಜಿಟಲ್ ಪಾವತಿ ಮಾಡಿ.',
      lookupLabel: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ ಅಥವಾ ಆಧಾರ್ ಕೊನೆಯ 4 ಅಂಕೆಗಳು',
      lookupPlaceholder: 'ಉದಾ: SJC-2026-004 ಅಥವಾ 9053',
      lookupCta: 'ಬಾಕಿ ಪರಿಶೀಲಿಸಿ →',
      quickDemoLabel: 'ತ್ವರಿತ ಡೆಮೊ:',
      demoChips: {
        overdue: 'ಅವಧಿ ಮೀರಿದೆ: SJC-2026-004',
        pending: 'ಬಾಕಿ ಇದೆ: SJC-2026-002',
        paid: 'ಪಾವತಿಸಲಾಗಿದೆ: SJC-2026-001',
      },
      notFoundPrefix: 'ಯಾವುದೇ ಇ-ಖಾತಾ ದಾಖಲೆ ಕಂಡುಬಂದಿಲ್ಲ:',
      notFoundHint: 'SJC-2026-004, SJC-2026-002, SJC-2026-001 ಅಥವಾ ಆಧಾರ್ ಅಂಕೆ 9053 ಪ್ರಯತ್ನಿಸಿ.',
      bondEyebrow: 'ಡಿಜಿಟಲ್ ಇ-ಖಾತಾ ಆಸ್ತಿ ಬಾಂಡ್',
      verifiedSeal: 'ದೃಢೀಕೃತ ಮುದ್ರೆ',
      ownerLabel: 'ಆಸ್ತಿ ಮಾಲೀಕರು',
      jurisdictionLabel: 'ವಾರ್ಡ್ ವ್ಯಾಪ್ತಿ',
      assessmentClassLabel: 'ಮೌಲ್ಯಮಾಪನ ವರ್ಗ',
      ledgerStatusLabel: 'ಲೆಡ್ಜರ್ ಸ್ಥಿತಿ',
      totalPayableLabel: 'ಒಟ್ಟು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ (ಸೆಸ್ ಮತ್ತು ದಂಡ ಸಹಿತ)',
      openInspectorCta: 'ವಿವರ ಪರಿಶೀಲಿಸಿ',
      monthsOverdueSuffix: 'ತಿಂಗಳು ಬಾಕಿ',
      zeroBalanceLabel: 'ಬಾಕಿ ಶೂನ್ಯ',
      inspector: {
        eyebrow: 'ನಾಗರಿಕ ಆಸ್ತಿ ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಬಾಕಿ ಪರಿಶೀಲನೆ',
        fyTag: 'ಆರ್ಥಿಕ ವರ್ಷ 2026–2027 ಮೌಲ್ಯಮಾಪನ',
        verifiedLedgerBadge: 'ದೃಢೀಕೃತ ಇ-ಖಾತಾ ಲೆಡ್ಜರ್',
        propertyIdLabel: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ',
        wardLabel: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ವಾರ್ಡ್',
        areaLabel: 'ನಿರ್ಮಿತ ವಿಸ್ತೀರ್ಣ',
        aadhaarLabel: 'ಆಧಾರ್ ಸಂಖ್ಯೆ',
        sqFtUnit: 'ಚ.ಅಡಿ',
        statementEyebrow: 'ಸ್ವಯಂಚಾಲಿತ ಲೆಕ್ಕಾಚಾರ',
        statementTitle: 'ಮನೆ ತೆರಿಗೆ ಮತ್ತು ದಂಡದ ವಿವರ ಪಟ್ಟಿ',
        scheduleTag: 'ಇ-ಖಾತಾ ಅನುಸೂಚಿ II',
        baseTaxTitle: 'ಮೂಲ ಮನೆ ತೆರಿಗೆ (ಆರ್ಥಿಕ ವರ್ಷ 2026–2027)',
        baseTaxDesc: 'ಸೂತ್ರ: ವಿಸ್ತೀರ್ಣ × ಶಾಸನಬದ್ಧ ದರ (₹1.2/ಚ.ಅಡಿ ವಸತಿ · ₹2.4/ಚ.ಅಡಿ ವಾಣಿಜ್ಯ)',
        cessTitle: '5% ನೈರ್ಮಲ್ಯ ಮತ್ತು ಕುಡಿಯುವ ನೀರಿನ ಸೆಸ್',
        cessDesc: 'ಗ್ರಾಮ ಪಂಚಾಯತ್ ನಾಗರಿಕ ನಿರ್ವಹಣಾ ಶುಲ್ಕ (ಮೂಲ ತೆರಿಗೆಯ 5%)',
        penaltyTitle: 'ಸ್ವಯಂಚಾಲಿತ ತಿಂಗಳಿಗೆ 2% ವಿಳಂಬ ದಂಡ',
        penaltyFormulaPrefix: 'ಸೂತ್ರ: ಮೂಲ ತೆರಿಗೆ × 2% ×',
        penaltyFormulaMonths: 'ತಿಂಗಳು ವಿಳಂಬ',
        penaltyZeroDesc: 'ಬಾಕಿ ಇಲ್ಲ — ಯಾವುದೇ ವಿಳಂಬ ದಂಡ ಅನ್ವಯಿಸುವುದಿಲ್ಲ',
        grandTotalPayable: 'ಒಟ್ಟು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ',
        grandTotalSettled: '2026–2027 ಪಾವತಿಸಿದ ಒಟ್ಟು ಮೊತ್ತ',
        deadlineHint: 'ಹೆಚ್ಚುವರಿ 2% ಮಾಸಿಕ ದಂಡ ತಪ್ಪಿಸಲು ಯುಪಿಐ ಅಥವಾ ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿಸಿ',
        settledHint: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಡಿಜಿಟಲ್ ಖಜಾನೆ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ಪೂರ್ಣವಾಗಿ ಪಾವತಿಸಲಾಗಿದೆ',
        historyTitle: 'ಬಹು-ವರ್ಷದ ಪಾವತಿ ಇತಿಹಾಸ',
        historyCountLabel: 'ದಾಖಲಾದ ಪಾವತಿಗಳು',
        historyEmpty: 'ಈ ಇ-ಖಾತಾ ಆಸ್ತಿಗೆ ಹಿಂದಿನ ವರ್ಷದ ಪಾವತಿ ದಾಖಲೆಗಳಿಲ್ಲ.',
        colFiscalYear: 'ಆರ್ಥಿಕ ವರ್ಷ',
        colReceiptHash: 'ರಶೀದಿ ಹ್ಯಾಶ್',
        colSettledOn: 'ಪಾವತಿಸಿದ ದಿನಾಂಕ',
        colMethod: 'ವಿಧಾನ',
        colStatus: 'ಸ್ಥಿತಿ',
        colAmount: 'ಮೊತ್ತ',
        settlementEyebrow: 'ಖಜಾನೆ ಪಾವತಿ ಸಾರಾಂಶ',
        settlementTitle: 'ಪಾವತಿ ವಿವರ ಸಾರಾಂಶ',
        settlementPropertyPrefix: 'ಆಸ್ತಿ:',
        netPayableLabel: 'ನಿವ್ವಳ ಪಾವತಿ ಮೊತ್ತ',
        netBalanceLabel: 'ನಿವ್ವಳ ಬಾಕಿ ಮೊತ್ತ',
        proceedToVaultCta: 'ಪಾವತಿ ವಾಲ್ಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ →',
        viewReceiptCta: 'ಅಧಿಕೃತ ಇ-ರಶೀದಿ ನೋಡಿ →',
        zeroFeeNote: 'ಶೂನ್ಯ ಸೇವಾ ಶುಲ್ಕ • ತಕ್ಷಣದ ಇ-ಖಾತಾ ರಶೀದಿ',
      },
      protocol: {
        eyebrow: 'ನಾಗರಿಕ ಕಾರ್ಯವಿಧಾನ',
        title: 'ನಾಲ್ಕು-ಹಂತದ ಡಿಜಿಟಲ್ ಪ್ರಕ್ರಿಯೆ',
        subtitle:
          'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಗ್ರಾಮ ಪಂಚಾಯತ್‌ಗಳಲ್ಲಿ ಸುಲಭ ಬಳಕೆ ಮತ್ತು ತಕ್ಷಣದ ಡಿಜಿಟಲ್ ದೃಢೀಕರಣಕ್ಕಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
        steps: [
          {
            num: '01',
            title: 'ಆಸ್ತಿ ಹುಡುಕಾಟ',
            desc: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ ಅಥವಾ ಆಧಾರ್ ಕೊನೆಯ 4 ಅಂಕೆಗಳಿಂದ ತಕ್ಷಣ ಇ-ಖಾತಾ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
          },
          {
            num: '02',
            title: 'ಸ್ವಯಂಚಾಲಿತ ಲೆಕ್ಕಾಚಾರ',
            desc: 'ಮೂಲ ತೆರಿಗೆ, 5% ನೈರ್ಮಲ್ಯ ಸೆಸ್ ಮತ್ತು ತಿಂಗಳಿಗೆ 2% ವಿಳಂಬ ದಂಡದ ಸ್ಪಷ್ಟ ವಿವರ.',
          },
          {
            num: '03',
            title: 'ತಕ್ಷಣದ ಯುಪಿಐ ಪಾವತಿ',
            desc: 'ಶೂನ್ಯ ಶುಲ್ಕದಲ್ಲಿ ಯುಪಿಐ ಕ್ಯೂಆರ್, ಯುಪಿಐ ಐಡಿ ಅಥವಾ ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿ.',
          },
          {
            num: '04',
            title: 'ದೃಢೀಕೃತ ಇ-ರಶೀದಿ',
            desc: 'ವಿಶಿಷ್ಟ ವಹಿವಾಟು ಹ್ಯಾಶ್ ಮತ್ತು ಮುದ್ರಿಸಬಹುದಾದ ಖಜಾನೆ ಮುದ್ರೆಯೊಂದಿಗೆ ರಶೀದಿ.',
          },
        ],
      },
      comparison: {
        eyebrow: 'ರಚನಾತ್ಮಕ ಬದಲಾವಣೆ',
        title: 'ಹಳೆಯ ಕಾಗದದ ರಿಜಿಸ್ಟರ್‌ಗಳು vs ಗ್ರಾಮ ನಿಧಿ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆ',
        legacyTitle: 'ಹಳೆಯ ಕಾಗದದ ರಿಜಿಸ್ಟರ್‌ಗಳು',
        legacyBadge: 'ಹಸ್ತಚಾಲಿತ ಹೊರೆ',
        legacyPoints: [
          'ಪಂಚಾಯತ್ ಕಚೇರಿಗೆ ಅಲೆದಾಟದಿಂದ ₹500–₹800 ದಿನಗೂಲಿ ನಷ್ಟ.',
          'ಅಸ್ಪಷ್ಟ ದಂಡ ಲೆಕ್ಕಾಚಾರ, ಹಾಳಾಗುವ ಕಾಗದದ ಪುಸ್ತಕಗಳು ಮತ್ತು ಕಳೆದುಹೋಗುವ ರಶೀದಿಗಳು.',
          'ನೈಜ-ಸಮಯದ ಡಿಸಿಬಿ ಮಾಹಿತಿ ಕೊರತೆ ಮತ್ತು 15–20% ಆಡಳಿತಾತ್ಮಕ ವೆಚ್ಚ.',
        ],
        digitalTitle: 'ಗ್ರಾಮ ನಿಧಿ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆ',
        digitalBadge: 'ದೃಢೀಕೃತ ವಿಧಾನ',
        digitalPoints: [
          'ಮೊಬೈಲ್‌ನಲ್ಲಿ ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ 24/7 ಸ್ವಯಂ-ಸೇವೆ.',
          'ನಿಖರ 5% ಸೆಸ್ ಮತ್ತು 2% ವಿಳಂಬ ದಂಡದ ಲೆಕ್ಕಾಚಾರ ಹಾಗೂ ತಕ್ಷಣದ ಇ-ರಶೀದಿ.',
          'ವಾರ್ಡ್-ವಾರು ಲೈವ್ ಡಿಸಿಬಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಬಾಕಿದಾರರಿಗೆ ಡಿಜಿಟಲ್ ನೋಟಿಸ್.',
        ],
      },
      estimator: {
        eyebrow: 'ನಾಗರಿಕ ಆರ್ಥಿಕ ಪ್ರಭಾವ',
        title: 'ಕುಟುಂಬ ವೇತನ-ಉಳಿತಾಯ ಅಂದಾಜು',
        subtitle:
          'ಪಂಚಾಯತ್ ಕಚೇರಿ ಭೇಟಿ, ಪ್ರಯಾಣ ವೆಚ್ಚ ಮತ್ತು ದಿನಗೂಲಿ ನಷ್ಟವನ್ನು ತಪ್ಪಿಸುವ ಮೂಲಕ ಚಿಕ್ಕಬಳ್ಳಾಪುರ ವಾರ್ಡ್‌ಗಳ ವಾರ್ಷಿಕ ಉಳಿತಾಯವನ್ನು ಅಂದಾಜು ಮಾಡಿ.',
        sliderLabel: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಮಾಡುವ ಕುಟುಂಬಗಳು',
        householdsUnit: 'ಕುಟುಂಬಗಳು',
        projectedLabel: 'ಅಂದಾಜು ಸಮುದಾಯ ವೇತನ ಮತ್ತು ಪ್ರಯಾಣ ಉಳಿತಾಯ',
        perYearSuffix: '/ ವರ್ಷ',
        perHouseholdLabel: 'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ',
        perHouseholdValue: '₹650 ಉಳಿತಾಯ',
        hoursReclaimedLabel: 'ಉಳಿದ ಕೆಲಸದ ಗಂಟೆಗಳು',
        hoursUnit: 'ಗಂಟೆಗಳು',
      },
    },
    vault: {
      sandboxTitle: 'ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಸಿಮ್ಯುಲೇಶನ್ — ಸಮುದಾಯ ಯೋಜನೆ ಪ್ರೋಟೋಟೈಪ್',
      sandboxDesc:
        'SJCIT 1BCP308 ಗಾಗಿ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ಪಾವತಿ ವಿಧಾನವನ್ನು ತೋರಿಸುತ್ತದೆ; ನೈಜ ಸರ್ಕಾರಿ ಅಳವಡಿಕೆಗೆ ಕರ್ನಾಟಕ ಖಜಾನೆ-II ಮತ್ತು UIDAI ಆಧಾರ್ eKYC ಅಗತ್ಯ.',
      propertySwitcherLabel: 'ಆಸ್ತಿ ಆಯ್ಕೆ:',
      doublePayTitle: 'ಡಬಲ್-ಪೇ ರಕ್ಷಣೆ ಸಕ್ರಿಯ — ಈಗಾಗಲೇ ಪಾವತಿಸಲಾಗಿದೆ',
      doublePayDesc:
        'ಈ ಇ-ಖಾತಾ ಆಸ್ತಿಯು 2026–2027 ಆರ್ಥಿಕ ವರ್ಷಕ್ಕೆ ಪಾವತಿಸಲಾಗಿದೆ. ಮರು ಪಾವತಿ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ; ಅಧಿಕೃತ ಇ-ರಶೀದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಮುದ್ರಿಸಬಹುದು.',
      terminalEyebrow: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಟರ್ಮಿನಲ್',
      terminalTitle: 'ಪಾವತಿ ದೃಢೀಕರಿಸಿ',
      tabQr: 'ಯುಪಿಐ ಕ್ಯೂಆರ್',
      tabUpi: 'ಯುಪಿಐ ಐಡಿ',
      tabCard: 'ಡೆಬಿಟ್ / ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
      qrScanHint: 'ಭೀಮ್, ಫೋನ್‌ಪೇ ಅಥವಾ ಗೂಗಲ್ ಪೇ ಮೂಲಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ • ವ್ಯಾಪಾರಿ:',
      merchantLabel: 'chikkaballapur.gp@sbi',
      upiHandleLabel: 'ದೃಢೀಕೃತ ಯುಪಿಐ ಐಡಿ ನಮೂದಿಸಿ',
      upiValidHint: 'ಮಾನ್ಯ ಯುಪಿಐ ವಿಳಾಸ — ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ವಿನಂತಿಗೆ ಸಿದ್ಧ',
      upiInvalidHint: 'ಮಾನ್ಯ ಯುಪಿಐ ಐಡಿ ನಮೂದಿಸಿ (ಉದಾ: name@okaxis)',
      cardNumberLabel: 'ರೂಪೇ / ಡೆಬಿಟ್ / ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ',
      cardExpiryLabel: 'ಅವಧಿ (MM/YY)',
      cardCvvLabel: 'ಸಿವಿವಿ (CVV)',
      cardInvalidHint: '16-ಅಂಕಿಯ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, ಮಾನ್ಯ MM/YY ಮತ್ತು 3-ಅಂಕಿಯ CVV ನಮೂದಿಸಿ.',
      authorizePayPrefix: 'ದೃಢೀಕರಿಸಿ ಪಾವತಿಸಿ',
      paymentAuthorizedLabel: 'ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ ✓',
      overlay: {
        eyebrow: 'ಖಜಾನೆ ದೃಢೀಕರಣ ಪ್ರಕ್ರಿಯೆ',
        title: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ',
        steps: [
          'ಇ-ಖಾತಾ ಮೌಲ್ಯಮಾಪನ ಹ್ಯಾಶ್ ಮತ್ತು ಸೆಸ್ ಲೆಡ್ಜರ್ ಪರಿಶೀಲನೆ',
          'ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಯುಪಿಐ/ಎನ್‌ಪಿಸಿಐ ಟೋಕನ್ ದೃಢೀಕರಣ',
          'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಇ-ರಶೀದಿ ಮುದ್ರೆ',
        ],
      },
      receipt: {
        govHeader: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ • ಚಿಕ್ಕಬಳ್ಳಾಪುರ',
        title: 'ಅಧಿಕೃತ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಇ-ರಶೀದಿ',
        subtitle: 'ಇ-ಖಾತಾ ಡಿಜಿಟಲ್ ಖಜಾನೆ ವೋಚರ್',
        badgeSettled: 'ಪಾವತಿಸಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
        badgeProvisional: 'ತಾತ್ಕಾಲಿಕ ಪೂರ್ವವೀಕ್ಷಣೆ',
        txnHashLabel: 'ವಹಿವಾಟು ಹ್ಯಾಶ್',
        timestampLabel: 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ',
        propertyIdLabel: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ',
        assesseeLabel: 'ಆಸ್ತಿ ಮಾಲೀಕರು',
        wardLabel: 'ವಾರ್ಡ್ ವ್ಯಾಪ್ತಿ',
        methodLabel: 'ಪಾವತಿ ವಿಧಾನ',
        baseTaxLabel: 'ಮೂಲ ಮನೆ ತೆರಿಗೆ',
        cessLabel: '5% ನೈರ್ಮಲ್ಯ ಮತ್ತು ನೀರಿನ ಸೆಸ್',
        penaltyLabel: 'ವಿಳಂಬ ದಂಡ (ತಿಂಗಳಿಗೆ 2%)',
        totalSettledLabel: 'ಒಟ್ಟು ಪಾವತಿಸಿದ ಮೊತ್ತ',
        totalPayableLabel: 'ಒಟ್ಟು ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ',
        signedByLine1: 'ಡಿಜಿಟಲ್ ಸಹಿ:',
        signedByLine2: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಲೆಡ್ಜರ್',
        auditStamp: 'ದೃಢೀಕೃತ ಖಜಾನೆ ರಶೀದಿ',
        downloadBtn: '.html ರಶೀದಿ ಡೌನ್‌ಲೋಡ್',
        printBtn: 'ಅಧಿಕೃತ ರಶೀದಿ ಮುದ್ರಿಸಿ',
      },
    },
    admin: {
      eyebrow: 'ಪಂಚಾಯತ್ ಕಂದಾಯ ನಿಯಂತ್ರಣ • ಚಿಕ್ಕಬಳ್ಳಾಪುರ',
      title: 'ನೈಜ-ಸಮಯದ ಬೇಡಿಕೆ, ವಸೂಲಿ ಮತ್ತು ಬಾಕಿ (DCB)',
      resetBtn: 'ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      registerBtn: '+ ಹೊಸ ಆಸ್ತಿ ನೋಂದಾಯಿಸಿ',
      kpiDemandTitle: 'ಒಟ್ಟು ತೆರಿಗೆ ಬೇಡಿಕೆ (26–27)',
      kpiDemandSubPrefix: 'ಒಟ್ಟು',
      kpiDemandSubSuffix: 'ಮೌಲ್ಯಮಾಪನ ಆಸ್ತಿಗಳು',
      kpiCollectedTitle: 'ಒಟ್ಟು ವಸೂಲಾದ ಆದಾಯ',
      kpiCollectedSubSuffix: 'ಆಸ್ತಿಗಳು ಪಾವತಿಸಿವೆ',
      kpiPendingTitle: 'ಬಾಕಿ ಮತ್ತು ಅವಧಿ ಮೀರಿದ ಮೊತ್ತ',
      kpiOverdueSuffix: 'ಅವಧಿ ಮೀರಿದ ಬಾಕಿದಾರರು',
      kpiComplianceTitle: 'ತೆರಿಗೆ ವಸೂಲಿ ಪ್ರಮಾಣ',
      kpiComplianceSub: 'ಕಾಗದದ ರಿಜಿಸ್ಟರ್‌ಗಿಂತ +14.2%',
      barChartTitle: 'ವಾರ್ಡ್-ವಾರು ವಸೂಲಿ ಮತ್ತು ಬಾಕಿ ವಿಶ್ಲೇಷಣೆ',
      barChartSub: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ವಾರ್ಡ್ 1–4 (ರೂ. ₹)',
      legendCollected: 'ವಸೂಲಾದ ಮೊತ್ತ',
      legendPending: 'ಬಾಕಿ / ಅವಧಿ ಮೀರಿದೆ',
      donutTitle: 'ಆಸ್ತಿ ಪಾವತಿ ಅನುಪಾತ',
      donutSubSuffix: 'ನೋಂದಾಯಿತ ಇ-ಖಾತಾ ಆಸ್ತಿಗಳು',
      donutCenterLabel: 'ವಸೂಲಿ',
      filterAll: 'ಎಲ್ಲಾ',
      searchPlaceholder: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ, ಮಾಲೀಕರು ಅಥವಾ ವಾರ್ಡ್ ಹುಡುಕಿ...',
      colPropertyId: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ',
      colOwner: 'ಮಾಲೀಕರ ಹೆಸರು',
      colWard: 'ವಾರ್ಡ್',
      colCategory: 'ವರ್ಗ',
      colStatus: 'ಸ್ಥಿತಿ',
      colPayable: 'ಮೊತ್ತ',
      colActions: 'ಕ್ರಮಗಳು',
      defaulterBadge: 'ಬಾಕಿದಾರ',
      sendNoticeBtn: 'ಡಿಜಿಟಲ್ ನೋಟಿಸ್ ಕಳುಹಿಸಿ',
      noticeDispatchedBadge: 'ನೋಟಿಸ್ ಕಳುಹಿಸಲಾಗಿದೆ ✓',
      receiptBtn: 'ಇ-ರಶೀದಿ',
      emptyTable: 'ಪ್ರಸ್ತುತ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಆಸ್ತಿಗಳು ಹೊಂದಾಣಿಕೆಯಾಗಲಿಲ್ಲ.',
      modal: {
        eyebrow: 'ಇ-ಖಾತಾ ಮೌಲ್ಯಮಾಪನ ನೋಂದಣಿ',
        title: 'ಹೊಸ ಆಸ್ತಿ ಮೌಲ್ಯಮಾಪನ ನೋಂದಾಯಿಸಿ',
        propertyIdLabel: 'ಆಸ್ತಿ ಸಂಖ್ಯೆ',
        aadhaarLabel: 'ಆಧಾರ್ ಕೊನೆಯ 4 ಅಂಕೆಗಳು',
        ownerLabel: 'ಮಾಲೀಕರ ಪೂರ್ಣ ಹೆಸರು',
        ownerPlaceholder: 'ಉದಾ: ಮಹೇಶ್ ಬಾಬು ಆರ್',
        wardLabel: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ವಾರ್ಡ್',
        areaLabel: 'ನಿರ್ಮಿತ ವಿಸ್ತೀರ್ಣ (ಚ.ಅಡಿ)',
        categoryLabel: 'ಆಸ್ತಿ ವರ್ಗ',
        statusLabel: 'ಆರಂಭಿಕ ಲೆಡ್ಜರ್ ಸ್ಥಿತಿ',
        overdueMonthsLabel: 'ವಿಳಂಬ ತಿಂಗಳುಗಳು (2% / ತಿಂಗಳು)',
        previewBase: 'ಮೂಲ ತೆರಿಗೆ',
        previewCess: '5% ಸೆಸ್',
        previewPenalty: 'ದಂಡ',
        previewTotal: 'ಲೆಕ್ಕಹಾಕಿದ ಬೇಡಿಕೆ',
        cancelBtn: 'ರದ್ದುಮಾಡಿ',
        submitBtn: 'ಇ-ಖಾತಾ ಲೆಡ್ಜರ್‌ಗೆ ಸೇರಿಸಿ',
        errIdRequired: 'ಮಾನ್ಯ ಆಸ್ತಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
        errIdDuplicate: 'ಈ ಆಸ್ತಿ ಸಂಖ್ಯೆ ಈಗಾಗಲೇ ಲೆಡ್ಜರ್‌ನಲ್ಲಿದೆ.',
        errOwnerRequired: 'ಆಸ್ತಿ ಮಾಲೀಕರ ಹೆಸರು ನಮೂದಿಸಿ.',
        errAadhaarInvalid: 'ನಿಖರ 4 ಅಂಕೆಗಳ ಆಧಾರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      },
    },
    impact: {
      baselineEyebrow: 'ಸಂಶೋಧನಾ ನೀತಿ ಆಧಾರ',
      baselineTitle: 'ಸಂಶೋಧನಾ ಪ್ರಭಾವ ಮತ್ತು ಗ್ರಾಮೀಣ ಡಿಜಿಟಲ್ ಸಿದ್ಧತೆ',
      stat1Caption: 'ಸರಾಸರಿ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಸ್ವಂತ ತೆರಿಗೆ ಆದಾಯದ ಪಾಲು (ವಾರ್ಷಿಕ ₹21,000)',
      stat1Source: 'ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕ್ (RBI 2024)',
      stat2Caption: 'ಅಂದಾಜು ವಸೂಲಿ ಆಡಳಿತ ವೆಚ್ಚ ಇಳಿಕೆ',
      stat2Source: 'ಸ್ವಯಂಚಾಲಿತ ಯುಪಿಐ ಮತ್ತು ಇ-ಖಾತಾ ಡಿಸಿಬಿ ಮೂಲಕ',
      stat3Caption: 'ಗ್ರಾಮೀಣ ಭಾರತದ ಇಂಟರ್ನೆಟ್ ಬಳಕೆದಾರರು',
      stat3Source: 'ಕರ್ನಾಟಕ ಪಂಚಾಯತ್‌ಗಳಲ್ಲಿ ಯುಪಿಐ ಸಿದ್ಧತೆಗೆ ಪುರಾವೆ',
      feasibilityEyebrow: 'ವ್ಯವಸ್ಥೆಯ ಮೌಲ್ಯಮಾಪನ',
      feasibilityTitle: 'ಮೂರು-ಆಧಾರದ ಕಾರ್ಯಸಾಧ್ಯತಾ ಅಧ್ಯಯನ',
      pillars: [
        {
          eyebrow: 'ಆರ್ಥಿಕ ಕಾರ್ಯಸಾಧ್ಯತೆ',
          title: 'ಶೂನ್ಯ-ವೆಚ್ಚದ ನಾಗರಿಕ ಪಾವತಿ',
          desc: 'ಕಾಗದ ಮುದ್ರಣ, ಲೆಡ್ಜರ್ ನಿರ್ವಹಣೆ ಮತ್ತು ದಿನಗೂಲಿ ನಷ್ಟವನ್ನು ತಪ್ಪಿಸಿ ಪಂಚಾಯತ್ ಸ್ವಂತ ಆದಾಯ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
        },
        {
          eyebrow: 'ತಾಂತ್ರಿಕ ಕಾರ್ಯಸಾಧ್ಯತೆ',
          title: 'ಹಗುರ ಕ್ಲೌಡ್ ಮತ್ತು ಯುಪಿಐ ವಿನ್ಯಾಸ',
          desc: '4G ಮೊಬೈಲ್ ಬ್ರೌಸರ್‌ಗಳಲ್ಲಿ ನಿಖರ ಸೆಸ್/ದಂಡ ಲೆಕ್ಕಾಚಾರ, ಹ್ಯಾಶ್ ಮತ್ತು ಖಜಾನೆ-II ಹೊಂದಾಣಿಕೆಯೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
        },
        {
          eyebrow: 'ಕಾರ್ಯಾಚರಣಾ ಕಾರ್ಯಸಾಧ್ಯತೆ',
          title: 'ತ್ರಿಭಾಷಾ ನಾಗರಿಕ ಸುಲಭತೆ',
          desc: 'ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಮತ್ತು ಹಿಂದಿ ಇಂಟರ್‌ಫೇಸ್‌ಗಳು ಪಂಚಾಯತ್ ಸಿಬ್ಬಂದಿ ಮತ್ತು ಗ್ರಾಮಸ್ಥರಿಗೆ ಸುಲಭ ಬಳಕೆ ಒದಗಿಸುತ್ತವೆ.',
        },
      ],
      roadmapEyebrow: 'ಸಮುದಾಯ ಯೋಜನೆ ಕಾಲಮಿತಿ',
      roadmapTitle: '4-ವಾರದ ಅನುಷ್ಠಾನ ಮಾರ್ಗಸೂಚಿ',
      weeks: [
        {
          tag: 'ವಾರ 01',
          title: 'ಕ್ಷೇತ್ರ ಸಮೀಕ್ಷೆ ಮತ್ತು ಇ-ಖಾತಾ ಪರಿಶೀಲನೆ',
          desc: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಗಳು ಮತ್ತು ನಾಗರಿಕರೊಂದಿಗೆ ಸಂವಾದ.',
        },
        {
          tag: 'ವಾರ 02',
          title: 'ತೆರಿಗೆ ಎಂಜಿನ್ ಮತ್ತು ಲೆಡ್ಜರ್ ವಿನ್ಯಾಸ',
          desc: 'ತೆರಿಗೆ ದರ, 5% ಸೆಸ್, 2% ಮಾಸಿಕ ದಂಡ ಮತ್ತು ಡಿಸಿಬಿ ಸಿಂಕ್ ಅಭಿವೃದ್ಧಿ.',
        },
        {
          tag: 'ವಾರ 03',
          title: 'ಯುಪಿಐ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಮತ್ತು ಇ-ರಶೀದಿ',
          desc: 'ಕ್ಯೂಆರ್ ಪಾವತಿ, ತ್ರಿಭಾಷಾ ಯುಐ ಮತ್ತು ಮುದ್ರಿಸಬಹುದಾದ ವೋಚರ್ ನಿರ್ಮಾಣ.',
        },
        {
          tag: 'ವಾರ 04',
          title: 'ಪೈಲಟ್ ಪರೀಕ್ಷೆ ಮತ್ತು 1BCP308 ವರದಿ',
          desc: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ವಾರ್ಡ್‌ಗಳ ಬಳಕೆದಾರರ ಪರೀಕ್ಷೆ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ದಾಖಲೆ.',
        },
      ],
      sdgs: [
        {
          code: 'UN SDG 9',
          title: 'ಉದ್ಯಮ, ನಾವೀನ್ಯತೆ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ',
          desc: 'ಗ್ರಾಮ ಪಂಚಾಯತ್‌ಗಳನ್ನು ಭಾರತದ ಯುಪಿಐ ಜಾಲಕ್ಕೆ ಜೋಡಿಸುವ ಗ್ರಾಮೀಣ ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ.',
        },
        {
          code: 'UN SDG 11',
          title: 'ಸುಸ್ಥಿರ ನಗರಗಳು ಮತ್ತು ಸಮುದಾಯಗಳು',
          desc: 'ನಿಯಮಿತ ಮನೆ ತೆರಿಗೆ ವಸೂಲಿಯಿಂದ ಸ್ಥಳೀಯ ನೈರ್ಮಲ್ಯ ಮತ್ತು ಕುಡಿಯುವ ನೀರಿನ ನಿಧಿ ಬಲಪಡಿಸುತ್ತದೆ.',
        },
        {
          code: 'UN SDG 16',
          title: 'ಶಾಂತಿ, ನ್ಯಾಯ ಮತ್ತು ಬಲವಾದ ಸಂಸ್ಥೆಗಳು',
          desc: 'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೂ ಪಾರದರ್ಶಕ, ಸೋರಿಕೆ-ರಹಿತ ಡಿಜಿಟಲ್ ರಶೀದಿ ಮತ್ತು ಹೊಣೆಗಾರಿಕೆ ಲೆಡ್ಜರ್.',
        },
      ],
      creditsEyebrow: 'ಸಂಸ್ಥೆಯ ಮಾನ್ಯತೆ',
      institutionName: 'SJC Institute of Technology (SJCIT)',
      departmentLine: 'ಮಾಹಿತಿ ವಿಜ್ಞಾನ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ (ISE)',
      locationLine: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ - 562 101, ಕರ್ನಾಟಕ',
      affiliationLine: 'VTU ಬೆಳಗಾವಿ ಅಡಿಯಲ್ಲಿ ಸ್ವಾಯತ್ತ ಸಂಸ್ಥೆ',
      courseBadge: 'ಸಮುದಾಯ ಯೋಜನೆ • 1BCP308 • ವಿಷಯ #21 • ಶೈಕ್ಷಣಿಕ ವರ್ಷ 2026–2027',
      projectTitleLabel: 'ಯೋಜನೆಯ ಶೀರ್ಷಿಕೆ',
      projectTitleValue: 'House Tax Collection through Digital Media',
      teamHeading: 'ಪ್ರಸ್ತುತಪಡಿಸುವ ತಂಡ',
      guidesHeading: 'ಯೋಜನಾ ಮಾರ್ಗದರ್ಶಕರು',
      guide1Role: 'ಸಹ ಪ್ರಾಧ್ಯಾಪಕರು, ISE ವಿಭಾಗ, SJCIT',
      guide2Role: 'ಸಹಾಯಕ ಪ್ರಾಧ್ಯಾಪಕರು, ISE ವಿಭಾಗ, SJCIT',
    },
    toasts: {
      paymentSuccessPrefix: 'ಪಾವತಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ! ಅಧಿಕೃತ ರಶೀದಿ:',
      alreadyPaid: 'ಈ ಆಸ್ತಿಗೆ 2026–2027 ತೆರಿಗೆ ಈಗಾಗಲೇ ಪಾವತಿಸಲಾಗಿದೆ.',
      invalidUpi: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ ಯುಪಿಐ ಐಡಿ ನಮೂದಿಸಿ (ಉದಾ: name@okaxis).',
      invalidCard: 'ದಯವಿಟ್ಟು ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, ಅವಧಿ ಮತ್ತು CVV ಪರಿಶೀಲಿಸಿ.',
      receiptDownloadedPrefix: 'ಅಧಿಕೃತ ಇ-ರಶೀದಿ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ:',
      noticeDispatchedPrefix: 'ಡಿಜಿಟಲ್ ಎಸ್‌ಎಂಎಸ್ ಮತ್ತು ಇ-ನೋಟಿಸ್ ಕಳುಹಿಸಲಾಗಿದೆ:',
      propertyRegisteredPrefix: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ ಇ-ಖಾತಾ ಲೆಡ್ಜರ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ:',
      demoReset: 'ಡೆಮೊ ಲೆಡ್ಜರ್ ಆರಂಭಿಕ 10 ಆಸ್ತಿಗಳ 2026–27 ಸ್ಥಿತಿಗೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ.',
    },
    aiGuide: {
      buttonLabel: 'ನಾಗರಿಕ AI ಮಾರ್ಗದರ್ಶಿ',
      title: 'ಗ್ರಾಮ ನಿಧಿ ನಾಗರಿಕ AI ಮಾರ್ಗದರ್ಶಿ',
      subtitle: 'ತೆರಿಗೆ ಲೆಕ್ಕ, ಇ-ಖಾತಾ ನಿಯಮ ಮತ್ತು ಯುಪಿಐ ಸಹಾಯ',
      welcome:
        'ನಮಸ್ಕಾರ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಆಸ್ತಿಯ ಮನೆ ತೆರಿಗೆ ವಿವರ, 5% ನೈರ್ಮಲ್ಯ ಸೆಸ್, ತಿಂಗಳಿಗೆ 2% ದಂಡದ ಸೂತ್ರ ಅಥವಾ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಯುಪಿಐ ಇ-ರಶೀದಿ ಬಗ್ಗೆ ವಿವರಿಸಬಲ್ಲೆ.',
      quickQuestions: [
        'ನನ್ನ ಪ್ರಸ್ತುತ ತೆರಿಗೆ ಮತ್ತು ದಂಡದ ವಿವರ ತಿಳಿಸಿ',
        '5% ನೈರ್ಮಲ್ಯ ಸೆಸ್ ಹೇಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ?',
        'ಈ ಯುಪಿಐ ಪಾವತಿ ನಿಜವಾದುದೋ ಅಥವಾ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಆಗಿದೆಯೋ?',
      ],
      inputPlaceholder: 'ಮನೆ ತೆರಿಗೆ, ಸೆಸ್ ಅಥವಾ ಇ-ರಶೀದಿ ಬಗ್ಗೆ ಕೇಳಿ...',
      sendBtn: 'ಕಳುಹಿಸಿ',
      thinking: 'ಇ-ಖಾತಾ ಲೆಡ್ಜರ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      offlineTag: 'ಆಫ್‌ಲೈನ್ ನಾಗರಿಕ ನಿಯಮ ಎಂಜಿನ್',
      contextPrefix: 'ಸಕ್ರಿಯ ಆಸ್ತಿ:',
    },
  },
  hi: {
    brand: {
      title: 'ग्राम निधि',
      subtitle: 'डिजिटल ग्राम पंचायत गृह कर पोर्टल',
      cloudSynced: 'क्लाउड लेजर सिंक',
    },
    nav: {
      portal: 'नागरिक पोर्टल',
      vault: 'भुगतान वॉल्ट',
      admin: 'प्रशासन डैशबोर्ड',
      impact: 'प्रभाव एवं क्रेडिट्स',
      railLabels: {
        portal: 'नागरिक पोर्टल',
        vault: 'भुगतान वॉल्ट',
        admin: 'प्रशासन डीसीबी',
        impact: 'प्रभाव व एसडीजी',
      },
      keyboardHint: 'टैब बदलने के लिए ← → दबाएं',
    },
    enums: {
      status: {
        PAID: 'भुगतान पूर्ण',
        PENDING: 'लंबित',
        OVERDUE: 'अतिदेय',
      },
      category: {
        Residential: 'आवासीय',
        Commercial: 'व्यावसायिक',
      },
      wards: {
        ward1: 'वार्ड 1, चिक्कबल्लापुर',
        ward2: 'वार्ड 2, नंदी क्रॉस',
        ward3: 'वार्ड 3, अगलगुर्की',
        ward4: 'वार्ड 4, मुद्देनाहल्ली',
      },
      wardShort: {
        ward1: 'वार्ड 1',
        ward2: 'वार्ड 2',
        ward3: 'वार्ड 3',
        ward4: 'वार्ड 4',
      },
      methods: {
        'UPI QR': 'यूपीआई क्यूआर',
        'UPI ID': 'यूपीआई आईडी',
        Card: 'डेबिट / क्रेडिट कार्ड',
      },
    },
    portal: {
      eyebrow: 'डिजिटल सार्वजनिक अवसंरचना • कोई कतार नहीं • 24/7 सेवा',
      heroTitle: 'ग्राम पंचायत गृह कर का आधुनिक और सरल डिजिटल भुगतान।',
      heroSubtext:
        'पंचायत कार्यालय की कतारों, कागजी रजिस्टर की त्रुटियों और दैनिक मजदूरी के नुकसान से बचें। चिक्कबल्लापुर ई-खाता संपत्ति कर की जांच करें और 90 सेकंड में डिजिटल भुगतान करें।',
      lookupLabel: 'संपत्ति आईडी या आधार के अंतिम 4 अंक',
      lookupPlaceholder: 'जैसे SJC-2026-004 या 9053',
      lookupCta: 'बकाया देखें →',
      quickDemoLabel: 'त्वरित डेमो:',
      demoChips: {
        overdue: 'अतिदेय: SJC-2026-004',
        pending: 'लंबित: SJC-2026-002',
        paid: 'भुगतान पूर्ण: SJC-2026-001',
      },
      notFoundPrefix: 'कोई ई-खाता रिकॉर्ड नहीं मिला:',
      notFoundHint: 'SJC-2026-004, SJC-2026-002, SJC-2026-001 या आधार अंक 9053 आज़माएं।',
      bondEyebrow: 'डिजिटल ई-खाता संपत्ति बॉन्ड',
      verifiedSeal: 'सत्यापित मुहर',
      ownerLabel: 'संपत्ति मालिक',
      jurisdictionLabel: 'वार्ड क्षेत्राधिकार',
      assessmentClassLabel: 'मूल्यांकन श्रेणी',
      ledgerStatusLabel: 'लेजर स्थिति',
      totalPayableLabel: 'कुल देय राशि (उपकर व जुर्माना सहित)',
      openInspectorCta: 'विवरण देखें',
      monthsOverdueSuffix: 'माह अतिदेय',
      zeroBalanceLabel: 'शून्य बकाया',
      inspector: {
        eyebrow: 'नागरिक संपत्ति मूल्यांकन एवं बकाया विवरण',
        fyTag: 'वित्त वर्ष 2026–2027 मूल्यांकन',
        verifiedLedgerBadge: 'सत्यापित ई-खाता लेजर',
        propertyIdLabel: 'संपत्ति आईडी',
        wardLabel: 'चिक्कबल्लापुर वार्ड',
        areaLabel: 'निर्मित क्षेत्रफल',
        aadhaarLabel: 'आधार संख्या',
        sqFtUnit: 'वर्ग फुट',
        statementEyebrow: 'स्वचालित कर गणना',
        statementTitle: 'स्वचालित गृह कर एवं जुर्माना विवरण',
        scheduleTag: 'ई-खाता अनुसूची II',
        baseTaxTitle: 'मूल गृह कर (वित्त वर्ष 2026–2027)',
        baseTaxDesc: 'सूत्र: निर्मित क्षेत्रफल × वैधानिक दर (₹1.2/वर्ग फुट आवासीय · ₹2.4/वर्ग फुट व्यावसायिक)',
        cessTitle: '5% स्वच्छता एवं जल उपकर',
        cessDesc: 'ग्राम पंचायत नागरिक रखरखाव शुल्क (मूल कर का 5%)',
        penaltyTitle: 'स्वचालित 2% मासिक विलंब शुल्क',
        penaltyFormulaPrefix: 'सूत्र: मूल कर × 2% ×',
        penaltyFormulaMonths: 'माह विलंब',
        penaltyZeroDesc: 'शून्य बकाया — कोई विलंब शुल्क लागू नहीं है',
        grandTotalPayable: 'कुल देय राशि',
        grandTotalSettled: 'वित्त वर्ष 2026–2027 भुगतान राशि',
        deadlineHint: 'आगे 2% मासिक जुर्माना रोकने के लिए यूपीआई या कार्ड से भुगतान करें',
        settledHint: 'चिक्कबल्लापुर डिजिटल कोष लेजर में पूर्ण भुगतान दर्ज',
        historyTitle: 'बहु-वर्षीय भुगतान इतिहास',
        historyCountLabel: 'दर्ज भुगतान',
        historyEmpty: 'इस ई-खाता संपत्ति के लिए अभी कोई पिछला भुगतान दर्ज नहीं है।',
        colFiscalYear: 'वित्त वर्ष',
        colReceiptHash: 'रसीद हैश',
        colSettledOn: 'भुगतान तिथि',
        colMethod: 'माध्यम',
        colStatus: 'स्थिति',
        colAmount: 'राशि',
        settlementEyebrow: 'कोष भुगतान सारांश',
        settlementTitle: 'भुगतान सारांश',
        settlementPropertyPrefix: 'संपत्ति:',
        netPayableLabel: 'शुद्ध देय राशि',
        netBalanceLabel: 'शेष देय राशि',
        proceedToVaultCta: 'भुगतान वॉल्ट पर जाएं →',
        viewReceiptCta: 'आधिकारिक ई-रसीद देखें →',
        zeroFeeNote: 'शून्य सुविधा शुल्क • त्वरित ई-खाता वाउचर',
      },
      protocol: {
        eyebrow: 'नागरिक कार्यप्रणाली',
        title: 'चार-चरणीय डिजिटल प्रोटोकॉल',
        subtitle:
          'चिक्कबल्लापुर ग्राम पंचायतों में सरल ग्रामीण उपयोग और त्वरित डिजिटल सत्यापन के लिए निर्मित।',
        steps: [
          {
            num: '01',
            title: 'संपत्ति खोज',
            desc: 'संपत्ति आईडी या आधार के अंतिम 4 अंकों से तुरंत ई-खाता रिकॉर्ड प्राप्त करें।',
          },
          {
            num: '02',
            title: 'स्वचालित मूल्यांकन',
            desc: 'पारदर्शी मूल गृह कर, 5% स्वच्छता उपकर और 2% मासिक जुर्माने की स्पष्ट गणना।',
          },
          {
            num: '03',
            title: 'त्वरित यूपीआई भुगतान',
            desc: 'शून्य शुल्क पर यूपीआई क्यूआर, यूपीआई आईडी या कार्ड से डिजिटल भुगतान।',
          },
          {
            num: '04',
            title: 'सत्यापित ई-रसीद',
            desc: 'अद्वितीय लेनदेन हैश और मुद्रण योग्य कोष मुहर के साथ सुरक्षित ई-वाउचर।',
          },
        ],
      },
      comparison: {
        eyebrow: 'संरचनात्मक परिवर्तन',
        title: 'पारंपरिक कागजी रजिस्टर बनाम ग्राम निधि डिजिटल प्रणाली',
        legacyTitle: 'पारंपरिक कागजी रजिस्टर',
        legacyBadge: 'मैनुअल बोझ',
        legacyPoints: [
          'पंचायत कार्यालय आने-जाने में आधे दिन की ₹500–₹800 दैनिक मजदूरी का नुकसान।',
          'अस्पष्ट मैनुअल जुर्माना, खराब होती बही-खाता पुस्तकें और खोई हुई रसीदें।',
          'लाइव डीसीबी डेटा का अभाव और 15–20% प्रशासनिक वसूली खर्च।',
        ],
        digitalTitle: 'ग्राम निधि डिजिटल प्रणाली',
        digitalBadge: 'सत्यापित प्रोटोकॉल',
        digitalPoints: [
          'किसी भी मोबाइल ब्राउज़र पर अंग्रेजी, कन्नड़ और हिंदी में 24/7 स्व-सेवा।',
          'सटीक 5% उपकर व 2% मासिक जुर्माना गणना और तत्काल सत्यापित ई-रसीद।',
          'वार्ड-स्तरीय लाइव डीसीबी डैशबोर्ड और बकायेदारों को डिजिटल नोटिस।',
        ],
      },
      estimator: {
        eyebrow: 'नागरिक आर्थिक प्रभाव',
        title: 'परिवार मजदूरी-बचत अनुमानक',
        subtitle:
          'पंचायत कार्यालय यात्रा, किराया और दैनिक मजदूरी के नुकसान को समाप्त करके चिक्कबल्लापुर वार्डों की वार्षिक बचत का अनुमान लगाएं।',
        sliderLabel: 'डिजिटल भुगतान करने वाले परिवार',
        householdsUnit: 'परिवार',
        projectedLabel: 'अनुमानित सामुदायिक मजदूरी एवं यात्रा बचत',
        perYearSuffix: '/ वर्ष',
        perHouseholdLabel: 'प्रति परिवार',
        perHouseholdValue: '₹650 बचत',
        hoursReclaimedLabel: 'बचाए गए कार्य घंटे',
        hoursUnit: 'घंटे',
      },
    },
    vault: {
      sandboxTitle: 'सैंडबॉक्स सिमुलेशन — सामुदायिक प्रोजेक्ट प्रोटोटाइप',
      sandboxDesc:
        'SJCIT 1BCP308 के लिए पूर्ण डिजिटल भुगतान प्रवाह दर्शाता है; वास्तविक सरकारी उपयोग हेतु कर्नाटक खजाने-II और UIDAI आधार eKYC एकीकरण आवश्यक है।',
      propertySwitcherLabel: 'संपत्ति चुनें:',
      doublePayTitle: 'डबल-पे सुरक्षा सक्रिय — भुगतान पूर्ण',
      doublePayDesc:
        'यह ई-खाता संपत्ति वित्त वर्ष 2026–2027 के लिए पहले ही भुगतान हो चुकी है। दोहरा भुगतान लॉक है; नीचे आधिकारिक ई-रसीद डाउनलोड या प्रिंट करें।',
      terminalEyebrow: 'डिजिटल भुगतान टर्मिनल',
      terminalTitle: 'भुगतान स्वीकृत करें',
      tabQr: 'यूपीआई क्यूआर',
      tabUpi: 'यूपीआई आईडी',
      tabCard: 'डेबिट / क्रेडिट कार्ड',
      qrScanHint: 'भीम, फोनपे या गूगल पे से स्कैन करें • व्यापारी:',
      merchantLabel: 'chikkaballapur.gp@sbi',
      upiHandleLabel: 'सत्यापित यूपीआई आईडी दर्ज करें',
      upiValidHint: 'मान्य यूपीआई प्रारूप — सैंडबॉक्स अनुरोध के लिए तैयार',
      upiInvalidHint: 'मान्य यूपीआई आईडी दर्ज करें (जैसे name@okaxis)',
      cardNumberLabel: 'रुपे / डेबिट / क्रेडिट कार्ड संख्या',
      cardExpiryLabel: 'समाप्ति तिथि (MM/YY)',
      cardCvvLabel: 'सीवीवी (CVV)',
      cardInvalidHint: 'कृपया 16-अंकीय कार्ड संख्या, मान्य MM/YY और 3-अंकीय CVV दर्ज करें।',
      authorizePayPrefix: 'स्वीकृत करें व भुगतान करें',
      paymentAuthorizedLabel: 'भुगतान स्वीकृत ✓',
      overlay: {
        eyebrow: 'राजकोषीय सत्यापन प्रक्रिया',
        title: 'डिजिटल भुगतान सत्यापित हो रहा है',
        steps: [
          'ई-खाता मूल्यांकन हैश व उपकर लेजर की जांच',
          'सैंडबॉक्स यूपीआई/एनपीसीआई टोकन की पुष्टि',
          'चिक्कबल्लापुर ग्राम पंचायत ई-रसीद मुहर अंकन',
        ],
      },
      receipt: {
        govHeader: 'कर्नाटक सरकार • चिक्कबल्लापुर',
        title: 'आधिकारिक ग्राम पंचायत ई-रसीद',
        subtitle: 'ई-खाता डिजिटल राजकोषीय वाउचर',
        badgeSettled: 'भुगतान पूर्ण एवं सत्यापित',
        badgeProvisional: 'अस्थायी पूर्वावलोकन',
        txnHashLabel: 'लेनदेन हैश',
        timestampLabel: 'दिनांक व समय',
        propertyIdLabel: 'संपत्ति आईडी',
        assesseeLabel: 'संपत्ति मालिक',
        wardLabel: 'वार्ड क्षेत्राधिकार',
        methodLabel: 'भुगतान माध्यम',
        baseTaxLabel: 'मूल गृह कर',
        cessLabel: '5% स्वच्छता व जल उपकर',
        penaltyLabel: 'विलंब शुल्क (2% / माह)',
        totalSettledLabel: 'कुल भुगतान राशि',
        totalPayableLabel: 'कुल देय राशि',
        signedByLine1: 'डिजिटल हस्ताक्षरित:',
        signedByLine2: 'चिक्कबल्लापुर ग्राम पंचायत लेजर',
        auditStamp: 'सत्यापित राजकोषीय वाउचर',
        downloadBtn: '.html वाउचर डाउनलोड करें',
        printBtn: 'आधिकारिक वाउचर प्रिंट करें',
      },
    },
    admin: {
      eyebrow: 'पंचायत राजस्व कमांड • चिक्कबल्लापुर',
      title: 'लाइव मांग, वसूली एवं शेष राशि (DCB)',
      resetBtn: 'डेमो डेटा रीसेट करें',
      registerBtn: '+ नई संपत्ति दर्ज करें',
      kpiDemandTitle: 'कुल कर मांग (26–27)',
      kpiDemandSubPrefix: 'कुल',
      kpiDemandSubSuffix: 'मूल्यांकित संपत्तियां',
      kpiCollectedTitle: 'कुल वसूल राजस्व',
      kpiCollectedSubSuffix: 'संपत्तियों का भुगतान',
      kpiPendingTitle: 'लंबित व अतिदेय बकाया',
      kpiOverdueSuffix: 'अतिदेय बकायेदार',
      kpiComplianceTitle: 'कर अनुपालन दर',
      kpiComplianceSub: 'कागजी रजिस्टर की तुलना में +14.2%',
      barChartTitle: 'वार्ड-वार वसूली बनाम लंबित बकाया',
      barChartSub: 'चिक्कबल्लापुर वार्ड 1–4 (रुपये ₹)',
      legendCollected: 'वसूल राशि',
      legendPending: 'लंबित / अतिदेय',
      donutTitle: 'संपत्ति भुगतान अनुपात',
      donutSubSuffix: 'पंजीकृत ई-खाता संपत्तियां',
      donutCenterLabel: 'वसूली',
      filterAll: 'सभी',
      searchPlaceholder: 'संपत्ति आईडी, मालिक या वार्ड खोजें...',
      colPropertyId: 'संपत्ति आईडी',
      colOwner: 'मालिक का नाम',
      colWard: 'वार्ड',
      colCategory: 'श्रेणी',
      colStatus: 'स्थिति',
      colPayable: 'देय राशि',
      colActions: 'कार्रवाई',
      defaulterBadge: 'बकायेदार',
      sendNoticeBtn: 'डिजिटल नोटिस भेजें',
      noticeDispatchedBadge: 'नोटिस भेजा गया ✓',
      receiptBtn: 'ई-रसीद',
      emptyTable: 'वर्तमान फ़िल्टर या खोज से कोई संपत्ति नहीं मिली।',
      modal: {
        eyebrow: 'ई-खाता मूल्यांकन पंजीकरण',
        title: 'नई संपत्ति का मूल्यांकन दर्ज करें',
        propertyIdLabel: 'संपत्ति आईडी',
        aadhaarLabel: 'आधार के अंतिम 4 अंक',
        ownerLabel: 'मालिक का पूरा नाम',
        ownerPlaceholder: 'जैसे महेश बाबू आर',
        wardLabel: 'चिक्कबल्लापुर वार्ड',
        areaLabel: 'निर्मित क्षेत्रफल (वर्ग फुट)',
        categoryLabel: 'संपत्ति श्रेणी',
        statusLabel: 'प्रारंभिक लेजर स्थिति',
        overdueMonthsLabel: 'अतिदेय माह (2% / माह)',
        previewBase: 'मूल कर',
        previewCess: '5% उपकर',
        previewPenalty: 'जुर्माना',
        previewTotal: 'गणित कुल मांग',
        cancelBtn: 'रद्द करें',
        submitBtn: 'ई-खाता लेजर में जोड़ें',
        errIdRequired: 'कृपया मान्य संपत्ति आईडी दर्ज करें।',
        errIdDuplicate: 'यह संपत्ति आईडी पहले से लेजर में मौजूद है।',
        errOwnerRequired: 'संपत्ति मालिक का नाम दर्ज करें।',
        errAadhaarInvalid: 'आधार के ठीक 4 अंक दर्ज करें।',
      },
    },
    impact: {
      baselineEyebrow: 'अनुसंधान नीति आधार',
      baselineTitle: 'शोध प्रभाव एवं ग्रामीण डिजिटल तत्परता',
      stat1Caption: 'औसत ग्राम पंचायत स्व-कर राजस्व हिस्सा (₹21,000/वर्ष औसत)',
      stat1Source: 'भारतीय रिज़र्व बैंक (RBI 2024)',
      stat2Caption: 'अनुमानित वसूली प्रशासनिक लागत में कमी',
      stat2Source: 'स्वचालित यूपीआई व ई-खाता डीसीबी मिलान से',
      stat3Caption: 'ग्रामीण भारतीय इंटरनेट उपयोगकर्ता',
      stat3Source: 'कर्नाटक पंचायतों में यूपीआई तत्परता का प्रमाण',
      feasibilityEyebrow: 'प्रणाली मूल्यांकन',
      feasibilityTitle: 'त्रि-स्तंभ व्यवहार्यता अध्ययन',
      pillars: [
        {
          eyebrow: 'आर्थिक व्यवहार्यता',
          title: 'शून्य-लागत नागरिक भुगतान',
          desc: 'कागज मुद्रण, भौतिक बही-खाता भंडारण और मजदूरी नुकसान को समाप्त कर पंचायत आय बढ़ाता है।',
        },
        {
          eyebrow: 'तकनीकी व्यवहार्यता',
          title: 'हल्का क्लाउड एवं यूपीआई ढांचा',
          desc: '4G मोबाइल ब्राउज़र पर सटीक उपकर/जुर्माना गणना, हैश और खजाने-II अनुकूलता के साथ चलता है।',
        },
        {
          eyebrow: 'परिचालन व्यवहार्यता',
          title: 'त्रिभाषी नागरिक सुगमता',
          desc: 'अंग्रेजी, कन्नड़ और हिंदी इंटरफ़ेस पंचायत कर्मचारियों व ग्रामीण नागरिकों के लिए सहज उपयोग सुनिश्चित करते हैं।',
        },
      ],
      roadmapEyebrow: 'सामुदायिक प्रोजेक्ट समयरेखा',
      roadmapTitle: '4-सप्ताह की कार्यान्वयन रूपरेखा',
      weeks: [
        {
          tag: 'सप्ताह 01',
          title: 'क्षेत्र सर्वेक्षण एवं ई-खाता ऑडिट',
          desc: 'चिक्कबल्लापुर ग्राम पंचायत अधिकारियों और नागरिकों के साथ आधारभूत साक्षात्कार।',
        },
        {
          tag: 'सप्ताह 02',
          title: 'कर इंजन एवं लेजर संरचना',
          desc: 'कर दर, 5% स्वच्छता उपकर, 2% मासिक जुर्माना और डीसीबी सिंक कोडिंग।',
        },
        {
          tag: 'सप्ताह 03',
          title: 'यूपीआई सैंडबॉक्स व ई-रसीद',
          desc: 'क्यूआर भुगतान, त्रिभाषी यूआई और प्रिंट करने योग्य वाउचर का निर्माण।',
        },
        {
          tag: 'सप्ताह 04',
          title: 'पायलट सत्यापन व 1BCP308 रिपोर्ट',
          desc: 'नमूना वार्डों में उपयोगिता परीक्षण और अंतिम शैक्षणिक दस्तावेज़ीकरण।',
        },
      ],
      sdgs: [
        {
          code: 'UN SDG 9',
          title: 'उद्योग, नवाचार और बुनियादी ढांचा',
          desc: 'ग्राम पंचायतों को भारत के यूपीआई नेटवर्क से जोड़ने वाला सशक्त ग्रामीण डिजिटल ढांचा।',
        },
        {
          code: 'UN SDG 11',
          title: 'सतत शहर और समुदाय',
          desc: 'नियमित गृह कर राजस्व के माध्यम से स्थानीय स्वच्छता और पेयजल निधि को मजबूत करता है।',
        },
        {
          code: 'UN SDG 16',
          title: 'शांति, न्याय और सशक्त संस्थाएं',
          desc: 'हर परिवार के लिए पारदर्शी, रिसाव-रहित डिजिटल रसीद और जवाबदेह नागरिक लेजर।',
        },
      ],
      creditsEyebrow: 'संस्थान श्रेय',
      institutionName: 'SJC Institute of Technology (SJCIT)',
      departmentLine: 'सूचना विज्ञान एवं अभियांत्रिकी विभाग (ISE)',
      locationLine: 'चिक्कबल्लापुर - 562 101, कर्नाटक',
      affiliationLine: 'VTU बेलगावी के अंतर्गत स्वायत्त संस्थान',
      courseBadge: 'सामुदायिक प्रोजेक्ट • 1BCP308 • विषय #21 • शैक्षणिक वर्ष 2026–2027',
      projectTitleLabel: 'प्रोजेक्ट शीर्षक',
      projectTitleValue: 'House Tax Collection through Digital Media',
      teamHeading: 'प्रस्तुतकर्ता दल',
      guidesHeading: 'प्रोजेक्ट मार्गदर्शक',
      guide1Role: 'एसोसिएट प्रोफेसर, ISE विभाग, SJCIT',
      guide2Role: 'असिस्टेंट प्रोफेसर, ISE विभाग, SJCIT',
    },
    toasts: {
      paymentSuccessPrefix: 'भुगतान स्वीकृत! आधिकारिक वाउचर जारी:',
      alreadyPaid: 'इस संपत्ति का वित्त वर्ष 2026–2027 कर पहले से भुगतान है।',
      invalidUpi: 'कृपया मान्य यूपीआई आईडी दर्ज करें (जैसे name@okaxis)।',
      invalidCard: 'कृपया कार्ड संख्या, समाप्ति तिथि और CVV जांचें।',
      receiptDownloadedPrefix: 'आधिकारिक ई-रसीद डाउनलोड हुई:',
      noticeDispatchedPrefix: 'डिजिटल एसएमएस व ई-नोटिस भेजा गया:',
      propertyRegisteredPrefix: 'चिक्कबल्लापुर ई-खाता लेजर में दर्ज:',
      demoReset: 'डेमो लेजर प्रारंभिक 10 संपत्तियों के 2026–27 स्नैपशॉट पर रीसेट हो गया।',
    },
    aiGuide: {
      buttonLabel: 'नागरिक AI गाइड',
      title: 'ग्राम निधि नागरिक AI गाइड',
      subtitle: 'कर गणना, ई-खाता नियम व यूपीआई मार्गदर्शन',
      welcome:
        'नमस्कार। मैं आपकी सक्रिय संपत्ति के गृह कर विवरण, 5% स्वच्छता उपकर, 2% मासिक जुर्माना सूत्र या सैंडबॉक्स यूपीआई ई-रसीद के बारे में सहायता कर सकता हूं।',
      quickQuestions: [
        'मेरे वर्तमान कर और जुर्माने की गणना समझाएं',
        '5% स्वच्छता उपकर कैसे निकाला जाता है?',
        'क्या यह यूपीआई भुगतान वास्तविक है या सैंडबॉक्स?',
      ],
      inputPlaceholder: 'गृह कर, उपकर या ई-रसीद के बारे में पूछें...',
      sendBtn: 'भेजें',
      thinking: 'ई-खाता लेजर जांच रहे हैं...',
      offlineTag: 'ऑफ़लाइन नागरिक नियम इंजन',
      contextPrefix: 'सक्रिय संपत्ति:',
    },
  },
};
