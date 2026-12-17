import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// Default host for local development with Next.js web backend
const BASE_URL = 'http://10.0.2.2:3000/api'; // Android Emulator default host

const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

const unwrap = (response, key) => response.data?.[key] ?? [];

const normalizeVehicle = (vehicle) => vehicle;

const normalizeService = (service) => ({
  ...service,
  categoryName: service.categoryName || service.category?.name,
});

const normalizeBooking = (booking) => ({
  ...booking,
  customerName: booking.customerName || booking.customer?.user?.name,
  customerPhone: booking.customerPhone || booking.customer?.phone || booking.customer?.user?.phone,
  vehicleName: booking.vehicleName || (booking.vehicle && `${booking.vehicle.brand} ${booking.vehicle.model} (${booking.vehicle.plateNumber})`),
  services: (booking.services || []).map((item) => ({
    ...item,
    name: item.name || item.service?.name,
  })),
});

const normalizeInvoice = (invoice) => ({
  ...invoice,
  customerName: invoice.customerName || invoice.customer?.user?.name,
  vehicleName: invoice.vehicleName || (invoice.booking?.vehicle && `${invoice.booking.vehicle.brand} ${invoice.booking.vehicle.model} (${invoice.booking.vehicle.plateNumber})`),
});

client.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock Initial Datasets for Expo standalone / local offline fallback
export const MOCK_DATA = {
  userCustomer: {
    id: 'usr-cust-1',
    name: 'Budi Santoso',
    email: 'customer@garasi.com',
    role: 'CUSTOMER',
    phone: '081234567890',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    customerProfile: {
      id: 'cust-profile-1',
      loyaltyPoints: 350,
      referralCode: 'GARASI-BUDI24',
      address: 'Jl. Sudirman No. 45, Jakarta Selatan',
    }
  },
  userAdmin: {
    id: 'usr-admin-1',
    name: 'Chief Mechanic Alex',
    email: 'admin@garasi.com',
    role: 'ADMIN',
    phone: '081199887766',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
  },
  vehicles: [
    {
      id: 'veh-1',
      customerId: 'cust-profile-1',
      type: 'CAR',
      brand: 'Porsche',
      model: '911 GT3 RS',
      variant: '4.0 Flat-6',
      year: 2023,
      color: 'Lizard Green',
      plateNumber: 'B 911 GT',
      vin: 'WP0ZZZ99ZLS123456',
      engineNumber: 'MA177-09281',
      transmission: 'AUTOMATIC',
      fuelType: 'PETROL',
      mileage: 12500,
      photo: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'veh-2',
      customerId: 'cust-profile-1',
      type: 'CAR',
      brand: 'BMW',
      model: 'M4 Competition',
      variant: 'xDrive Coupé',
      year: 2022,
      color: 'Isle of Man Green',
      plateNumber: 'B 4 M4',
      vin: 'WBS33AY050CK98765',
      engineNumber: 'S58B30A-77',
      transmission: 'AUTOMATIC',
      fuelType: 'PETROL',
      mileage: 28400,
      photo: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'veh-3',
      customerId: 'cust-profile-2',
      type: 'MOTORCYCLE',
      brand: 'Ducati',
      model: 'Panigale V4 S',
      variant: '1103 cc',
      year: 2023,
      color: 'Ducati Red',
      plateNumber: 'B 4000 DUC',
      vin: 'ZDM1300AAKB001122',
      engineNumber: 'Desmosedici-44',
      transmission: 'MANUAL',
      fuelType: 'PETROL',
      mileage: 4100,
      photo: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80',
    }
  ],
  services: [
    {
      id: 'srv-1',
      categoryId: 'cat-1',
      categoryName: 'Servis Berkala & Maintenance',
      name: 'Major Performance Service & Tune Up',
      description: 'Ganti oli sintetis ester, filter oli, pusi iridium, pembersihan throttle body, scan ecu komputer.',
      price: 2750000,
      estimatedMinutes: 120,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'srv-2',
      categoryId: 'cat-1',
      categoryName: 'Servis Berkala & Maintenance',
      name: 'Executive Engine Oil & Filter Flush',
      description: 'Penggantian oli mesin high performance 5W-40 beserta flushing system dan filter baru.',
      price: 1350000,
      estimatedMinutes: 45,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'srv-3',
      categoryId: 'cat-2',
      categoryName: 'Braking & Suspension System',
      name: 'Ceramic Brake Pad & Rotor Resurfacing',
      description: 'Pemeriksaan rem full set, penggantian kampas rem keramik dan bubut disc brake pengereman presisi.',
      price: 3200000,
      estimatedMinutes: 90,
      isPopular: false,
      image: 'https://images.unsplash.com/photo-1600793575654-910699b5e4d4?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'srv-4',
      categoryId: 'cat-3',
      categoryName: 'Detailing & Ceramic Coating',
      name: 'Full Body Nano Ceramic Coating 9H',
      description: 'Polish 3-step, paint correction, aplikasi lapisan Nano Ceramic Coating 9H tahan gores 3 tahun.',
      price: 6500000,
      estimatedMinutes: 360,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=400&q=80',
    }
  ],
  bookings: [
    {
      id: 'bk-101',
      bookingNumber: 'GRS-2026-08101',
      customerId: 'cust-profile-1',
      customerName: 'Budi Santoso',
      customerPhone: '081234567890',
      vehicleId: 'veh-1',
      vehicleName: 'Porsche 911 GT3 RS (B 911 GT)',
      status: 'REPAIR',
      date: '2026-08-14',
      timeSlot: '09:00 AM',
      mechanicName: 'Mas Hendra (Senior Specialist)',
      bayNumber: 'Pit Stop #01',
      notes: 'Harap periksa juga tekanan suspensi pneumatic dan saringan udara.',
      totalAmount: 4100000,
      services: [
        { id: 'bs-1', serviceId: 'srv-1', name: 'Major Performance Service & Tune Up', price: 2750000 },
        { id: 'bs-2', serviceId: 'srv-2', name: 'Executive Engine Oil & Filter Flush', price: 1350000 }
      ],
      progressSteps: [
        { id: 'p1', stage: 'WAITING', title: 'Kedatangan & Check-in', description: 'Kendaraan diterima oleh Service Advisor.', timestamp: '2026-08-14 09:00', completedBy: 'Reception' },
        { id: 'p2', stage: 'INSPECTION', title: 'Inspeksi & Scan Komputer ECU', description: 'Pemeriksaan 40 titik komponen dan scan error code.', timestamp: '2026-08-14 09:30', completedBy: 'Mechanic Hendra' },
        { id: 'p3', stage: 'REPAIR', title: 'Proses Pengerjaan Tune Up', description: 'Penggantian oli ester sintetis dan tune up throttle body.', timestamp: '2026-08-14 10:15', completedBy: 'Mechanic Hendra' }
      ]
    },
    {
      id: 'bk-102',
      bookingNumber: 'GRS-2026-08102',
      customerId: 'cust-profile-1',
      customerName: 'Budi Santoso',
      customerPhone: '081234567890',
      vehicleId: 'veh-2',
      vehicleName: 'BMW M4 Competition (B 4 M4)',
      status: 'COMPLETED',
      date: '2026-08-10',
      timeSlot: '02:00 PM',
      mechanicName: 'Doni K (Brake & Wheel Specialist)',
      bayNumber: 'Pit Stop #03',
      notes: 'Penggantian kampas rem depan belakang.',
      totalAmount: 3200000,
      services: [
        { id: 'bs-3', serviceId: 'srv-3', name: 'Ceramic Brake Pad & Rotor Resurfacing', price: 3200000 }
      ],
      progressSteps: [
        { id: 'p11', stage: 'WAITING', title: 'Check-in Kendaraan', timestamp: '2026-08-10 14:00', completedBy: 'Reception' },
        { id: 'p12', stage: 'REPAIR', title: 'Ganti Kampas Rem Keramik', timestamp: '2026-08-10 14:30', completedBy: 'Mechanic Doni' },
        { id: 'p13', stage: 'QUALITY_CHECK', title: 'Test Drive & QC Pengereman', timestamp: '2026-08-10 15:30', completedBy: 'QC Chief' },
        { id: 'p14', stage: 'COMPLETED', title: 'Selesai & Diserahkan ke Pemilik', timestamp: '2026-08-10 16:00', completedBy: 'Service Advisor' }
      ]
    }
  ],
  spareParts: [
    {
      id: 'sp-1',
      sku: 'OL-MOB1-5W40',
      barcode: '880123456789',
      name: 'Mobil 1 FS X2 Synthetic 5W-40 4L',
      category: 'Oli & Pelumas',
      brand: 'Mobil 1',
      purchasePrice: 650000,
      sellingPrice: 850000,
      stock: 45,
      minStock: 10,
      warehouseLocation: 'Rak A-02',
      supplierName: 'PT Mobil Oil Indonesia',
    },
    {
      id: 'sp-2',
      sku: 'BRK-BREM-P911',
      barcode: '880987654321',
      name: 'Brembo Carbon-Ceramic Pad Set (Porsche)',
      category: 'Sistem Pengereman',
      brand: 'Brembo',
      purchasePrice: 1800000,
      sellingPrice: 2400000,
      stock: 4,
      minStock: 5,
      warehouseLocation: 'Rak B-11 (Gudang Khusus)',
      supplierName: 'Brembo Official Import',
    },
    {
      id: 'sp-3',
      sku: 'FLT-KN-M4',
      barcode: '880456789123',
      name: 'K&N High-Flow Air Filter Element M4',
      category: 'Filter & Intake',
      brand: 'K&N',
      purchasePrice: 900000,
      sellingPrice: 1250000,
      stock: 12,
      minStock: 3,
      warehouseLocation: 'Rak A-05',
      supplierName: 'PT Autoparts Nusantara',
    }
  ],
  suppliers: [
    {
      id: 'sup-1',
      companyName: 'PT Mobil Oil Indonesia',
      contactPerson: 'Bambang Supriyadi',
      email: 'sales@mobiloil.co.id',
      phone: '021-5551234',
      address: 'Kawasan Industri Pulogadung Blok C No. 12, Jakarta Timur',
    },
    {
      id: 'sup-2',
      companyName: 'Brembo Official Import',
      contactPerson: 'David Kurnia',
      email: 'david@brembo-import.id',
      phone: '021-7778899',
      address: 'Jl. Raya Industri BSD No. 8, Tangerang Selatan',
    }
  ],
  customers: [
    {
      id: 'cust-profile-1',
      name: 'Budi Santoso',
      email: 'customer@garasi.com',
      phone: '081234567890',
      loyaltyPoints: 350,
      address: 'Jl. Sudirman No. 45, Jakarta Selatan',
      vehiclesCount: 2,
    },
    {
      id: 'cust-profile-2',
      name: 'Rian Pratama',
      email: 'rian@gmail.com',
      phone: '081765432109',
      loyaltyPoints: 120,
      address: 'Jl. Gatot Subroto Kav. 12, Jakarta Selatan',
      vehiclesCount: 1,
    }
  ],
  invoices: [
    {
      id: 'inv-1001',
      invoiceNumber: 'INV-2026-08101',
      bookingId: 'bk-101',
      bookingNumber: 'GRS-2026-08101',
      customerName: 'Budi Santoso',
      vehicleName: 'Porsche 911 GT3 RS',
      subtotal: 4100000,
      taxAmount: 451000,
      discountAmount: 200000,
      grandTotal: 4351000,
      paymentStatus: 'UNPAID',
      paymentMethod: 'QRIS / Transfer',
      paidAt: null,
      createdAt: '2026-08-14',
    },
    {
      id: 'inv-1002',
      invoiceNumber: 'INV-2026-08102',
      bookingId: 'bk-102',
      bookingNumber: 'GRS-2026-08102',
      customerName: 'Budi Santoso',
      vehicleName: 'BMW M4 Competition',
      subtotal: 3200000,
      taxAmount: 352000,
      discountAmount: 0,
      grandTotal: 3552000,
      paymentStatus: 'PAID',
      paymentMethod: 'CREDIT_CARD',
      paidAt: '2026-08-10 16:05',
      createdAt: '2026-08-10',
    }
  ],
  finance: {
    totalRevenue: 48500000,
    monthlyTarget: 60000000,
    paidInvoicesCount: 18,
    unpaidInvoicesCount: 3,
    recentPayments: [
      { id: 'pm-1', date: '2026-08-10', customerName: 'Budi Santoso', amount: 3552000, method: 'Credit Card', status: 'PAID' },
      { id: 'pm-2', date: '2026-08-09', customerName: 'Rian Pratama', amount: 6500000, method: 'Bank Transfer', status: 'PAID' },
      { id: 'pm-3', date: '2026-08-08', customerName: 'Siti Rahma', amount: 2750000, method: 'QRIS', status: 'PAID' }
    ]
  },
  settings: {
    workshopName: 'GARASI+ Luxury Workshop',
    address: 'Jl. Boulevard Barat Raya No. 88, Kelapa Gading, Jakarta Utara',
    phone: '021-88997766',
    email: 'info@garasiplus.co.id',
    openingHours: 'Senin - Sabtu (08:00 - 18:00 WIB)',
    taxPercentage: 11,
  }
};

export const apiService = {
  // Auth
  login: async (email, password) => {
    try {
      const response = await client.post('/auth/login', { email, password });
      return response.data;
    } catch (e) {
      // Fallback local authentication mode
      if (email.includes('admin')) {
        return { success: true, token: 'mock-admin-jwt-token', user: MOCK_DATA.userAdmin };
      } else {
        return { success: true, token: 'mock-customer-jwt-token', user: MOCK_DATA.userCustomer };
      }
    }
  },

  register: async (data) => {
    try {
      const response = await client.post('/auth/register', data);
      return response.data;
    } catch (e) {
      return {
        success: true,
        token: 'mock-new-jwt-token',
        user: {
          id: 'usr-new-' + Date.now(),
          name: data.name,
          email: data.email,
          role: 'CUSTOMER',
          phone: data.phone,
          customerProfile: { loyaltyPoints: 50, referralCode: 'GARASI-' + Math.floor(1000 + Math.random() * 9000) }
        }
      };
    }
  },

  // Vehicles
  getVehicles: async () => {
    try {
      const response = await client.get('/vehicles');
      return unwrap(response, 'vehicles').map(normalizeVehicle);
    } catch (e) {
      return MOCK_DATA.vehicles;
    }
  },

  addVehicle: async (data) => {
    try {
      const response = await client.post('/vehicles', data);
      return response.data.vehicle;
    } catch (e) {
      const newVeh = { id: 'veh-' + Date.now(), ...data };
      MOCK_DATA.vehicles.unshift(newVeh);
      return newVeh;
    }
  },

  // Services
  getServices: async () => {
    try {
      const response = await client.get('/services');
      return unwrap(response, 'services').map(normalizeService);
    } catch (e) {
      return MOCK_DATA.services;
    }
  },

  addService: async (data) => {
    try {
      const response = await client.post('/services', data);
      return response.data.service;
    } catch (e) {
      const newSrv = { id: 'srv-' + Date.now(), ...data };
      MOCK_DATA.services.unshift(newSrv);
      return newSrv;
    }
  },

  // Bookings
  getBookings: async () => {
    try {
      const response = await client.get('/bookings');
      return unwrap(response, 'bookings').map(normalizeBooking);
    } catch (e) {
      return MOCK_DATA.bookings;
    }
  },

  createBooking: async (data) => {
    try {
      const response = await client.post('/bookings', {
        ...data,
        serviceIds: data.serviceIds || (data.services || []).map((service) => service.id),
      });
      return normalizeBooking(response.data.booking);
    } catch (e) {
      const newBk = {
        id: 'bk-' + Date.now(),
        bookingNumber: 'GRS-2026-' + Math.floor(10000 + Math.random() * 90000),
        status: 'WAITING',
        totalAmount: data.totalAmount || 1500000,
        date: data.date,
        timeSlot: data.timeSlot,
        vehicleName: data.vehicleName || 'Vehicle',
        notes: data.notes || '',
        services: data.services || [],
        progressSteps: [
          { id: 'p1', stage: 'WAITING', title: 'Booking Diterima', description: 'Menunggu konfirmasi kedatangan', timestamp: new Date().toLocaleString() }
        ],
        ...data,
      };
      MOCK_DATA.bookings.unshift(newBk);
      return newBk;
    }
  },

  updateBookingStatus: async (id, status, mechanicName, bayNumber) => {
    try {
      const response = await client.put(`/bookings/${id}/status`, { status, mechanicName, bayNumber });
      return response.data;
    } catch (e) {
      const bk = MOCK_DATA.bookings.find(b => b.id === id);
      if (bk) {
        bk.status = status;
        if (mechanicName) bk.mechanicName = mechanicName;
        if (bayNumber) bk.bayNumber = bayNumber;
        bk.progressSteps.push({
          id: 'step-' + Date.now(),
          stage: status,
          title: `Status Diperbarui: ${status}`,
          description: `Penanganan oleh ${bk.mechanicName || 'Mekanik'}`,
          timestamp: new Date().toLocaleString()
        });
      }
      return bk;
    }
  },

  // Spare Parts
  getSpareParts: async () => {
    try {
      const response = await client.get('/spare-parts');
      return unwrap(response, 'spareParts');
    } catch (e) {
      return MOCK_DATA.spareParts;
    }
  },

  addSparePart: async (data) => {
    try {
      const response = await client.post('/spare-parts', data);
      return response.data.sparePart;
    } catch (e) {
      const newPart = { id: 'sp-' + Date.now(), ...data };
      MOCK_DATA.spareParts.unshift(newPart);
      return newPart;
    }
  },

  // Suppliers
  getSuppliers: async () => {
    try {
      const response = await client.get('/suppliers');
      return unwrap(response, 'suppliers');
    } catch (e) {
      return MOCK_DATA.suppliers;
    }
  },

  addSupplier: async (data) => {
    try {
      const response = await client.post('/suppliers', data);
      return response.data.supplier;
    } catch (e) {
      const newSup = { id: 'sup-' + Date.now(), ...data };
      MOCK_DATA.suppliers.unshift(newSup);
      return newSup;
    }
  },

  // Customers
  getCustomers: async () => {
    try {
      const response = await client.get('/customers');
      return unwrap(response, 'customers').map((customer) => ({
        ...customer,
        name: customer.name || customer.user?.name,
        email: customer.email || customer.user?.email,
      }));
    } catch (e) {
      return MOCK_DATA.customers;
    }
  },

  // Invoices
  getInvoices: async () => {
    try {
      const response = await client.get('/invoices');
      return unwrap(response, 'invoices').map(normalizeInvoice);
    } catch (e) {
      return MOCK_DATA.invoices;
    }
  },

  // Finance
  getFinance: async () => {
    try {
      const response = await client.get('/finance');
      return { ...response.data.stats, ...response.data };
    } catch (e) {
      return MOCK_DATA.finance;
    }
  },

  // Settings
  getSettings: async () => {
    try {
      const response = await client.get('/settings');
      return response.data.settings;
    } catch (e) {
      return MOCK_DATA.settings;
    }
  }
};
