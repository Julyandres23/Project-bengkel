const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting GARASI+ Database Seeding...');

  // Clean database
  await prisma.activityLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.repairNote.deleteMany();
  await prisma.repairProgress.deleteMany();
  await prisma.bookingService.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.inventoryTransaction.deleteMany();
  await prisma.sparePart.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.service.deleteMany();
  await prisma.serviceCategory.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.voucher.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Users
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@garasi.id',
      passwordHash,
      name: 'Alexander Wright',
      role: 'ADMIN',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      phone: '+62 812-9000-8888',
    },
  });

  const customerUser = await prisma.user.create({
    data: {
      email: 'budi@gmail.com',
      passwordHash,
      name: 'Budi Santoso',
      role: 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      phone: '+62 811-2233-4455',
    },
  });

  const customerProfile = await prisma.customer.create({
    data: {
      userId: customerUser.id,
      phone: '+62 811-2233-4455',
      address: 'Kebayoran Baru, Jakarta Selatan',
      loyaltyPoints: 350,
      referralCode: 'GARASI-BUDI99',
    },
  });

  // Additional demo customers for admin table
  const cust2User = await prisma.user.create({
    data: {
      email: 'dian.sastrowardoyo@gmail.com',
      passwordHash,
      name: 'Dian Sastrowardoyo',
      role: 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      phone: '+62 813-8877-6655',
    },
  });

  const cust2Profile = await prisma.customer.create({
    data: {
      userId: cust2User.id,
      phone: '+62 813-8877-6655',
      address: 'Pondok Indah, Jakarta Selatan',
      loyaltyPoints: 800,
      referralCode: 'GARASI-DIAN88',
    },
  });

  // 2. Vehicles
  const porsche = await prisma.vehicle.create({
    data: {
      customerId: customerProfile.id,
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
    },
  });

  const ducati = await prisma.vehicle.create({
    data: {
      customerId: customerProfile.id,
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
    },
  });

  const bmw = await prisma.vehicle.create({
    data: {
      customerId: cust2Profile.id,
      type: 'CAR',
      brand: 'BMW',
      model: 'M4 Competition',
      variant: 'xDrive 3.0 TwinTurbo',
      year: 2022,
      color: 'Isle of Man Green',
      plateNumber: 'B 4 M4 COMPETITION',
      vin: 'WBS33AY050CH90123',
      engineNumber: 'S58B30T0',
      transmission: 'AUTOMATIC',
      fuelType: 'PETROL',
      mileage: 14200,
      photo: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
    },
  });

  // 3. Service Categories & Services
  const catMaintenance = await prisma.serviceCategory.create({
    data: {
      name: 'Servis Berkala & Routine Maintenance',
      description: 'Perawatan rutin standar pabrikan untuk menjaga performa optimal mesin',
      icon: 'Wrench',
    },
  });

  const catPerformance = await prisma.serviceCategory.create({
    data: {
      name: 'Engine Performance & Diagnostic Scan',
      description: 'Scanning OBD-II tingkat lanjut, tuning ECU, dan kalibrasi sistem pembakaran',
      icon: 'Cpu',
    },
  });

  const catBrakes = await prisma.serviceCategory.create({
    data: {
      name: 'Sistem Pengereman & Kaki-kaki',
      description: 'Servis rem Brembo/Akebono, penggantian kampas, skimming disk rotor, & suspensi',
      icon: 'Disc',
    },
  });

  const catDetailing = await prisma.serviceCategory.create({
    data: {
      name: 'Luxury Detailing & Nano Ceramic Coating',
      description: 'Perlindungan cat premium 9H Ceramic Coating, paint correction, & interior spa',
      icon: 'Sparkles',
    },
  });

  // Services
  const srv1 = await prisma.service.create({
    data: {
      categoryId: catMaintenance.id,
      name: 'Supercar Synthetic Oil Flush & Filter Package',
      description: 'Penggantian oli Mobil 1 0W-40 / ESP Synthetic 4-6 Liter + OEM Filter + Multi-point inspection 50 titik',
      price: 1850000,
      estimatedMinutes: 60,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80',
    },
  });

  const srv2 = await prisma.service.create({
    data: {
      categoryId: catPerformance.id,
      name: 'Comprehensive ECU Scanning & Performance Dyno Tune',
      description: 'Diagnosa sistem kelistrikan, pembacaan error code dealer level, & pembersihan injector',
      price: 1250000,
      estimatedMinutes: 90,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&auto=format&fit=crop&q=80',
    },
  });

  const srv3 = await prisma.service.create({
    data: {
      categoryId: catBrakes.id,
      name: 'Brembo High Performance Brake Pad Replacement & Skimming',
      description: 'Penggantian kampas rem keramik Brembo depan/belakang dan bubut presisi rotor disc',
      price: 2450000,
      estimatedMinutes: 120,
      isPopular: true,
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80',
    },
  });

  const srv4 = await prisma.service.create({
    data: {
      categoryId: catDetailing.id,
      name: '9H Nano Ceramic Coating (3-Layer Protection)',
      description: 'Paint correction 3-stage, eliminasi swirl mark, 3 lapis ceramic coating hydrophobic 3 tahun garansi',
      price: 4800000,
      estimatedMinutes: 360,
      isPopular: false,
      image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600',
    },
  });

  // 4. Suppliers & Spare Parts
  const supplier1 = await prisma.supplier.create({
    data: {
      companyName: 'PT Autoparts Germany Indonesia',
      contactPerson: 'Hendra Gunawan',
      email: 'sales@autoparts-germany.co.id',
      phone: '+62 21-5544-3322',
      address: 'Kawasan Industri Pulogadung, Jakarta Timur',
    },
  });

  const supplier2 = await prisma.supplier.create({
    data: {
      companyName: 'PT Brembo Official Distributor',
      contactPerson: 'Sisca Wijaya',
      email: 'info@brembo-id.com',
      phone: '+62 21-7788-9900',
      address: 'BSD Techno Park, Tangerang Selatan',
    },
  });

  const part1 = await prisma.sparePart.create({
    data: {
      sku: 'OIL-MOB-001',
      barcode: '8880192830192',
      name: 'Mobil 1 FS 0W-40 Synthetic Engine Oil (4L)',
      category: 'Fluids & Lubricants',
      brand: 'Mobil 1',
      purchasePrice: 620000,
      sellingPrice: 850000,
      supplierId: supplier1.id,
      stock: 35,
      minStock: 8,
      warehouseLocation: 'Rak A-01',
      image: 'https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?w=400',
    },
  });

  const part2 = await prisma.sparePart.create({
    data: {
      sku: 'BRM-PAD-002',
      barcode: '7765109827361',
      name: 'Brembo Ceramic Front Brake Pads (Porsche/BMW M)',
      category: 'Brake System',
      brand: 'Brembo',
      purchasePrice: 1400000,
      sellingPrice: 1950000,
      supplierId: supplier2.id,
      stock: 4, // Low stock on purpose for low stock alerts!
      minStock: 6,
      warehouseLocation: 'Rak B-04',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400',
    },
  });

  // 5. Active Bookings
  const booking1 = await prisma.booking.create({
    data: {
      bookingNumber: 'GRS-202607-001',
      customerId: customerProfile.id,
      vehicleId: porsche.id,
      status: 'REPAIR',
      date: '2026-07-29',
      timeSlot: '10:00 AM',
      mechanicName: 'Master Mechanic Rian',
      bayNumber: 'Bay 01 - Supercar Lift',
      notes: 'Suara decit halus pada rem saat pengereman kecepatan rendah.',
      totalAmount: 4300000,
    },
  });

  await prisma.bookingService.createMany({
    data: [
      { bookingId: booking1.id, serviceId: srv1.id, price: 1850000 },
      { bookingId: booking1.id, serviceId: srv3.id, price: 2450000 },
    ],
  });

  await prisma.repairProgress.createMany({
    data: [
      { bookingId: booking1.id, stage: 'WAITING', title: 'Booking Diterima', description: 'Pelanggan telah memilih jadwal jam 10:00 AM', completedBy: 'System' },
      { bookingId: booking1.id, stage: 'CONFIRMED', title: 'Terkonfirmasi & Bay Dialokasikan', description: 'Kendaraan tiba dan masuk ke Bay 01', completedBy: 'Alexander Wright' },
      { bookingId: booking1.id, stage: 'INSPECTION', title: 'Inspeksi Awal Selesai', description: 'Ketebalan kampas rem tinggal 25%, oli perlu diganti', completedBy: 'Rian' },
      { bookingId: booking1.id, stage: 'REPAIR', title: 'Sedang Proses Pengerjaan', description: 'Penggantian Oli Mobil 1 & Kampas Rem Brembo', completedBy: 'Rian' },
    ],
  });

  await prisma.repairNote.create({
    data: {
      bookingId: booking1.id,
      inspectionReport: 'Kondisi mesin secara umum sangat baik. Kampas rem depan aus tidak merata.',
      mechanicNotes: 'Rotor disc telah di-skimming halus 0.2mm. Torsi baut roda dikencangkan sesuai spesifikasi pabrikan 160Nm.',
      beforeImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600',
      afterImage: 'https://images.unsplash.com/photo-1600706432523-991147a4fb2e?w=600',
      checklist: JSON.stringify([
        { item: 'Cek Oli Mesin & Filter', done: true },
        { item: 'Cek Minyak Rem & Selang', done: true },
        { item: 'Cek Tekanan Angin Ban (32 psi)', done: true },
        { item: 'Skimming Disc Brake Rotor', done: true },
        { item: 'Test Drive Evaluasi Rem', done: false },
      ]),
    },
  });

  // Invoice for Booking 1
  const inv1 = await prisma.invoice.create({
    data: {
      invoiceNumber: 'INV-2026-0001',
      bookingId: booking1.id,
      customerId: customerProfile.id,
      subtotal: 4300000,
      taxAmount: 473000,
      discountAmount: 100000,
      grandTotal: 4673000,
      paymentStatus: 'UNPAID',
      paymentMethod: 'QRIS',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GARASI-INV-2026-0001-4673000',
    },
  });

  // Completed Booking 2
  const booking2 = await prisma.booking.create({
    data: {
      bookingNumber: 'GRS-202607-002',
      customerId: cust2Profile.id,
      vehicleId: bmw.id,
      status: 'COMPLETED',
      date: '2026-07-28',
      timeSlot: '02:00 PM',
      mechanicName: 'Senior Mechanic Doni',
      bayNumber: 'Bay 03 - Tuning Zone',
      notes: 'Tune up berkala & scan ECU.',
      totalAmount: 1250000,
    },
  });

  await prisma.bookingService.create({
    data: { bookingId: booking2.id, serviceId: srv2.id, price: 1250000 },
  });

  await prisma.repairProgress.createMany({
    data: [
      { bookingId: booking2.id, stage: 'WAITING', title: 'Booking Diterima', completedBy: 'System' },
      { bookingId: booking2.id, stage: 'CONFIRMED', title: 'Terkonfirmasi', completedBy: 'Alexander Wright' },
      { bookingId: booking2.id, stage: 'INSPECTION', title: 'Inspeksi & Scan ECU', completedBy: 'Doni' },
      { bookingId: booking2.id, stage: 'REPAIR', title: 'Pembersihan Injector', completedBy: 'Doni' },
      { bookingId: booking2.id, stage: 'QUALITY_CHECK', title: 'QC Dyno Pass', completedBy: 'Doni' },
      { bookingId: booking2.id, stage: 'READY_PICKUP', title: 'Siap Diambil', completedBy: 'Doni' },
      { bookingId: booking2.id, stage: 'COMPLETED', title: 'Selesai & Lunas', completedBy: 'System' },
    ],
  });

  const inv2 = await prisma.invoice.create({
    data: {
      invoiceNumber: 'INV-2026-0002',
      bookingId: booking2.id,
      customerId: cust2Profile.id,
      subtotal: 1250000,
      taxAmount: 137500,
      discountAmount: 0,
      grandTotal: 1387500,
      paymentStatus: 'PAID',
      paymentMethod: 'TRANSFER',
      paidAt: new Date('2026-07-28T16:30:00Z'),
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GARASI-INV-2026-0002-1387500',
    },
  });

  await prisma.payment.create({
    data: {
      invoiceId: inv2.id,
      amount: 1387500,
      method: 'BANK_TRANSFER',
      referenceNo: 'BCA-992817263',
    },
  });

  // Vouchers
  await prisma.voucher.createMany({
    data: [
      { code: 'GARASI50', discountAmount: 50000, minSpend: 500000, validUntil: new Date('2026-12-31') },
      { code: 'LUXURY100', discountAmount: 100000, minSpend: 1500000, validUntil: new Date('2026-12-31') },
    ],
  });

  // Settings
  const settingsData = [
    { key: 'workshop_name', value: 'GARASI+ Luxury Workshop' },
    { key: 'phone', value: '+62 812-9000-8888' },
    { key: 'whatsapp', value: '+6281290008888' },
    { key: 'email', value: 'service@garasiplus.id' },
    { key: 'address', value: 'Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan' },
    { key: 'business_hours', value: 'Senin - Sabtu: 08:00 - 18:00 WIB' },
    { key: 'tax_rate', value: '11' },
  ];

  for (const item of settingsData) {
    await prisma.setting.create({ data: item });
  }

  // Notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: customerUser.id,
        title: 'Mobil Porsche 911 GT3 Sedang Diperbaiki',
        message: 'Mekanik Rian sedang melakukan pergantian oli & pengereman di Bay 01.',
        type: 'REPAIR',
      },
      {
        userId: adminUser.id,
        title: 'Peringatan Stok Rendah!',
        message: 'Brembo Ceramic Front Brake Pads sisa 4 unit (Di bawah batas minimum 6).',
        type: 'SYSTEM',
      },
    ],
  });

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
