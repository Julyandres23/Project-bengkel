// Centralized Rich Fallback Dummy Data for Offline / No-DB Mode
export const DUMMY_ADMIN = {
  id: 'usr_admin_01',
  name: 'Alexander Wright',
  email: 'admin@garasi.id',
  role: 'ADMIN',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  phone: '0896-4303-6628',
};

export const DUMMY_CUSTOMER = {
  id: 'usr_customer_01',
  name: 'Budi Santoso',
  email: 'budi@gmail.com',
  role: 'CUSTOMER',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  phone: '0896-4303-6628',
  customerId: 'cust_01',
  loyaltyPoints: 350,
};

export const DUMMY_CUSTOMERS = [
  {
    id: 'cust_01',
    userId: 'usr_customer_01',
    phone: '0896-4303-6628',
    address: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
    loyaltyPoints: 350,
    referralCode: 'GARASI-BUDI99',
    user: DUMMY_CUSTOMER,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'cust_02',
    userId: 'usr_customer_02',
    phone: '0812-9876-5432',
    address: 'Pondok Indah, Jakarta Selatan',
    loyaltyPoints: 500,
    referralCode: 'GARASI-DIAN88',
    user: {
      id: 'usr_customer_02',
      name: 'Dian Sastrowardoyo',
      email: 'dian@gmail.com',
      role: 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      phone: '0812-9876-5432',
    },
    createdAt: new Date().toISOString(),
  },
];

export const DUMMY_VEHICLES = [
  {
    id: 'veh_01',
    customerId: 'cust_01',
    type: 'CAR',
    brand: 'Porsche',
    model: '911 GT3 RS',
    variant: '4.0 Flat-6',
    year: 2023,
    color: 'Jet Black Metallic',
    plateNumber: 'B 911 PAS',
    vin: 'WP0ZZZ99ZLS198273',
    engineNumber: 'MA177-8902',
    transmission: 'DCT',
    fuelType: 'PETROL',
    mileage: 8450,
    photo: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'veh_02',
    customerId: 'cust_01',
    type: 'MOTORCYCLE',
    brand: 'Ducati',
    model: 'Panigale V4 S',
    variant: '1103cc Desmosedici',
    year: 2024,
    color: 'Ducati Red',
    plateNumber: 'B 4444 DUC',
    vin: 'ZDM123V4S009871',
    engineNumber: 'V4S-99120',
    transmission: 'MANUAL',
    fuelType: 'PETROL',
    mileage: 2100,
    photo: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'veh_03',
    customerId: 'cust_02',
    type: 'CAR',
    brand: 'BMW',
    model: 'M4 Competition',
    variant: '3.0 Twin-Turbo S58',
    year: 2024,
    color: 'Isle of Man Green',
    plateNumber: 'B 4 M4',
    vin: 'WBS33AZ00LCM99812',
    engineNumber: 'S58B30T0',
    transmission: 'AUTOMATIC',
    fuelType: 'PETROL',
    mileage: 5200,
    photo: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800',
    createdAt: new Date().toISOString(),
  },
];

export const DUMMY_SERVICES = [
  {
    id: 'srv_01',
    name: 'Supercar Synthetic Oil & Multi-Point Inspection',
    description: 'Penggantian oli Mobil 1 Synthetic + Filter OEM Porsche/BMW/Ducati + multi-point check 50 titik presisi.',
    price: 1850000,
    estimatedMinutes: 60,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600',
    category: { name: 'MAINTENANCE' },
  },
  {
    id: 'srv_02',
    name: 'ECU Scanning Dealer Level & Dyno Calibration',
    description: 'Diagnosa error code tingkat lanjut, re-kalibrasi pembakaran, dan tuning efisiensi bahan bakar.',
    price: 1250000,
    estimatedMinutes: 90,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600',
    category: { name: 'PERFORMANCE' },
  },
  {
    id: 'srv_03',
    name: 'Brembo Brake Replacement & Disc Rotor Skimming',
    description: 'Penggantian kampas rem keramik Brembo presisi tinggi & bubut halus rotor disc bebas getaran.',
    price: 2450000,
    estimatedMinutes: 120,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600',
    category: { name: 'BRAKES' },
  },
  {
    id: 'srv_04',
    name: '9H Nano Ceramic Coating 3-Layer Protection',
    description: 'Paint correction 3-stage, eliminasi baret halus, dan perlindungan kilau hydrofobik garansi 3 tahun.',
    price: 4800000,
    estimatedMinutes: 360,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600',
    category: { name: 'DETAILING' },
  },
  {
    id: 'srv_05',
    name: 'Superbike Desmo Valve Clearance & Motul 300V',
    description: 'Pengecekan valve clearance desmodromic, penggantian oli Motul 300V Factory Line, & kalibrasi kopling.',
    price: 1650000,
    estimatedMinutes: 150,
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600',
    category: { name: 'SUPERBIKE' },
  },
];

export const DUMMY_BOOKINGS = [
  {
    id: 'book_01',
    bookingNumber: 'GRS-2026-0001',
    customerId: 'cust_01',
    vehicleId: 'veh_01',
    status: 'REPAIR',
    date: '2026-11-15',
    timeSlot: '10:00 AM',
    mechanicName: 'Doni Pratama (Gold Master)',
    bayNumber: 'Bay 01 - Supercar Lift',
    notes: 'Harap periksa rem Brembo dan ganti oli Mobil 1 ESP X3 0W-40',
    totalAmount: 4300000,
    vehicle: DUMMY_VEHICLES[0],
    customer: DUMMY_CUSTOMERS[0],
    services: [
      { service: DUMMY_SERVICES[0] },
      { service: DUMMY_SERVICES[2] },
    ],
    progressSteps: [
      { id: 'st_1', stage: 'WAITING', title: 'Reservasi Dibuat', completedAt: new Date().toISOString() },
      { id: 'st_2', stage: 'INSPECTION', title: 'Inspeksi Awal Selesai', completedAt: new Date().toISOString() },
      { id: 'st_3', stage: 'REPAIR', title: 'Pengerjaan Oli & Baut Centerlock 600 Nm', completedAt: new Date().toISOString() },
      { id: 'st_4', stage: 'READY_PICKUP', title: 'Uji Jalan & Quality Check' },
    ],
    repairNotes: [
      {
        id: 'note_01',
        inspectionReport: 'Kondisi rem depan aus 65%, oli mesin sudah waktunya flush.',
        mechanicNotes: 'Torsi baut centerlock roda dikencangkan sesuai spesifikasi pabrikan 600 Nm.',
        beforeImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600',
        afterImage: 'https://images.unsplash.com/photo-1600706432523-991147a4fb2e?w=600',
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'book_02',
    bookingNumber: 'GRS-2026-0002',
    customerId: 'cust_01',
    vehicleId: 'veh_02',
    status: 'COMPLETED',
    date: '2026-11-05',
    timeSlot: '01:00 PM',
    mechanicName: 'Rian Santoso',
    bayNumber: 'Bay 03 - Motorcycle Lift',
    notes: 'Desmo service rutin 2000 KM',
    totalAmount: 1650000,
    vehicle: DUMMY_VEHICLES[1],
    customer: DUMMY_CUSTOMERS[0],
    services: [{ service: DUMMY_SERVICES[4] }],
    progressSteps: [
      { id: 'st_11', stage: 'WAITING', title: 'Reservasi Dibuat' },
      { id: 'st_12', stage: 'COMPLETED', title: 'Servis Selesai & Lunas' },
    ],
    createdAt: new Date().toISOString(),
  },
];

export const DUMMY_INVOICES = [
  {
    id: 'inv_01',
    invoiceNumber: 'INV-2026-0001',
    bookingId: 'book_01',
    customerId: 'cust_01',
    subtotal: 4300000,
    taxAmount: 473000,
    discountAmount: 0,
    grandTotal: 4773000,
    paymentStatus: 'UNPAID',
    paymentMethod: 'QRIS',
    booking: DUMMY_BOOKINGS[0],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'inv_02',
    invoiceNumber: 'INV-2026-0002',
    bookingId: 'book_02',
    customerId: 'cust_01',
    subtotal: 1650000,
    taxAmount: 181500,
    discountAmount: 100000,
    grandTotal: 1731500,
    paymentStatus: 'PAID',
    paymentMethod: 'BANK_TRANSFER',
    booking: DUMMY_BOOKINGS[1],
    createdAt: new Date().toISOString(),
  },
];

export const DUMMY_FINANCE = {
  stats: {
    totalRevenue: 108500000,
    totalBookings: 86,
    activeRepairs: 4,
    completedRepairs: 82,
    totalCustomers: 124,
  },
  monthlyRevenue: [
    { month: 'Mei', revenue: 68000000, bookings: 42 },
    { month: 'Jun', revenue: 79000000, bookings: 54 },
    { month: 'Jul', revenue: 88000000, bookings: 61 },
    { month: 'Agt', revenue: 95000000, bookings: 68 },
    { month: 'Sep', revenue: 102000000, bookings: 74 },
    { month: 'Okt', revenue: 108500000, bookings: 86 },
  ],
  vehicleDistribution: [
    { name: 'Porsche & Supercar', value: 38, color: '#2563EB' },
    { name: 'BMW M & AMG', value: 32, color: '#F97316' },
    { name: 'Ducati & Superbike', value: 20, color: '#22C55E' },
    { name: 'Luxury SUV', value: 10, color: '#A855F7' },
  ],
};

export const DUMMY_SPARE_PARTS = [
  { id: 'sp_1', sku: 'OIL-MOBIL1-0W40', name: 'Mobil 1 ESP X3 0W-40 (4L)', category: 'Oils', stock: 24, minStock: 6, unitPrice: 850000 },
  { id: 'sp_2', sku: 'BRK-BREMBO-PORSCHE', name: 'Brembo Carbon-Ceramic Pads (Front)', category: 'Brakes', stock: 4, minStock: 6, unitPrice: 2450000 },
  { id: 'sp_3', sku: 'OIL-MOTUL-300V', name: 'Motul 300V Factory Line 15W-50 (1L)', category: 'Oils', stock: 36, minStock: 10, unitPrice: 385000 },
  { id: 'sp_4', sku: 'FLT-OEM-PORSCHE', name: 'Porsche OEM Oil Filter 992 GT3', category: 'Filters', stock: 12, minStock: 4, unitPrice: 420000 },
];

export const DUMMY_SUPPLIERS = [
  { id: 'sup_1', companyName: 'PT Brembo Motorsport Indonesia', contactPerson: 'Hendra Saputra', email: 'sales@brembo-id.com', phone: '0812-3344-5566', address: 'Kawasan Industri Pulogadung, Jakarta' },
  { id: 'sup_2', companyName: 'PT Mobil Lubricants Prima', contactPerson: 'Bambang Irawan', email: 'order@mobil-distributor.id', phone: '0811-2233-4455', address: 'Tanjung Priok, Jakarta Utara' },
];

// Initialize or return global store for persistent live state in dev/demo mode
if (!globalThis.__garasiStore) {
  globalThis.__garasiStore = {
    bookings: JSON.parse(JSON.stringify(DUMMY_BOOKINGS)),
    invoices: JSON.parse(JSON.stringify(DUMMY_INVOICES)),
    vehicles: JSON.parse(JSON.stringify(DUMMY_VEHICLES)),
    customers: JSON.parse(JSON.stringify(DUMMY_CUSTOMERS)),
    spareParts: JSON.parse(JSON.stringify(DUMMY_SPARE_PARTS)),
    suppliers: JSON.parse(JSON.stringify(DUMMY_SUPPLIERS)),
    finance: JSON.parse(JSON.stringify(DUMMY_FINANCE)),
  };
}

export function getStore() {
  if (!globalThis.__garasiStore) {
    globalThis.__garasiStore = {
      bookings: JSON.parse(JSON.stringify(DUMMY_BOOKINGS)),
      invoices: JSON.parse(JSON.stringify(DUMMY_INVOICES)),
      vehicles: JSON.parse(JSON.stringify(DUMMY_VEHICLES)),
      customers: JSON.parse(JSON.stringify(DUMMY_CUSTOMERS)),
      spareParts: JSON.parse(JSON.stringify(DUMMY_SPARE_PARTS)),
      suppliers: JSON.parse(JSON.stringify(DUMMY_SUPPLIERS)),
      finance: JSON.parse(JSON.stringify(DUMMY_FINANCE)),
    };
  }
  return globalThis.__garasiStore;
}

