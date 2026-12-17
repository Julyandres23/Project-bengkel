-- ==============================================================================
-- GARASI+ LUXURY WORKSHOP MANAGEMENT - SUPABASE POSTGRESQL SCHEMA & SEED DATA
-- Project: https://gixoftnhowrwqovsczls.supabase.co
-- ==============================================================================

-- 1. DROP EXISTING TABLES IF ANY (Clean Slate)
DROP TABLE IF EXISTS "ActivityLog" CASCADE;
DROP TABLE IF EXISTS "Notification" CASCADE;
DROP TABLE IF EXISTS "Payment" CASCADE;
DROP TABLE IF EXISTS "Invoice" CASCADE;
DROP TABLE IF EXISTS "RepairNote" CASCADE;
DROP TABLE IF EXISTS "RepairProgress" CASCADE;
DROP TABLE IF EXISTS "BookingService" CASCADE;
DROP TABLE IF EXISTS "Booking" CASCADE;
DROP TABLE IF EXISTS "InventoryTransaction" CASCADE;
DROP TABLE IF EXISTS "SparePart" CASCADE;
DROP TABLE IF EXISTS "Supplier" CASCADE;
DROP TABLE IF EXISTS "Service" CASCADE;
DROP TABLE IF EXISTS "ServiceCategory" CASCADE;
DROP TABLE IF EXISTS "Vehicle" CASCADE;
DROP TABLE IF EXISTS "Customer" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;
DROP TABLE IF EXISTS "Voucher" CASCADE;
DROP TABLE IF EXISTS "Setting" CASCADE;

-- 2. CREATE TABLES
CREATE TABLE "User" (
    "id" TEXT PRIMARY KEY,
    "email" TEXT UNIQUE NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'CUSTOMER',
    "avatar" TEXT,
    "phone" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Customer" (
    "id" TEXT PRIMARY KEY,
    "userId" TEXT UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "phone" TEXT NOT NULL,
    "address" TEXT,
    "loyaltyPoints" INTEGER NOT NULL DEFAULT 0,
    "referralCode" TEXT UNIQUE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Vehicle" (
    "id" TEXT PRIMARY KEY,
    "customerId" TEXT NOT NULL REFERENCES "Customer"("id") ON DELETE CASCADE,
    "type" TEXT NOT NULL DEFAULT 'CAR',
    "brand" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "variant" TEXT,
    "year" INTEGER NOT NULL,
    "color" TEXT NOT NULL,
    "plateNumber" TEXT NOT NULL,
    "vin" TEXT,
    "engineNumber" TEXT,
    "transmission" TEXT NOT NULL DEFAULT 'AUTOMATIC',
    "fuelType" TEXT NOT NULL DEFAULT 'PETROL',
    "mileage" INTEGER NOT NULL DEFAULT 0,
    "photo" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ServiceCategory" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT UNIQUE NOT NULL,
    "description" TEXT,
    "icon" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Service" (
    "id" TEXT PRIMARY KEY,
    "categoryId" TEXT NOT NULL REFERENCES "ServiceCategory"("id") ON DELETE CASCADE,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "estimatedMinutes" INTEGER NOT NULL DEFAULT 60,
    "isPopular" BOOLEAN NOT NULL DEFAULT FALSE,
    "image" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Booking" (
    "id" TEXT PRIMARY KEY,
    "bookingNumber" TEXT UNIQUE NOT NULL,
    "customerId" TEXT NOT NULL REFERENCES "Customer"("id") ON DELETE CASCADE,
    "vehicleId" TEXT NOT NULL REFERENCES "Vehicle"("id") ON DELETE CASCADE,
    "status" TEXT NOT NULL DEFAULT 'WAITING',
    "date" TEXT NOT NULL,
    "timeSlot" TEXT NOT NULL,
    "mechanicName" TEXT,
    "bayNumber" TEXT,
    "notes" TEXT,
    "totalAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "BookingService" (
    "id" TEXT PRIMARY KEY,
    "bookingId" TEXT NOT NULL REFERENCES "Booking"("id") ON DELETE CASCADE,
    "serviceId" TEXT NOT NULL REFERENCES "Service"("id") ON DELETE CASCADE,
    "price" DOUBLE PRECISION NOT NULL
);

CREATE TABLE "RepairProgress" (
    "id" TEXT PRIMARY KEY,
    "bookingId" TEXT NOT NULL REFERENCES "Booking"("id") ON DELETE CASCADE,
    "stage" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedBy" TEXT
);

CREATE TABLE "RepairNote" (
    "id" TEXT PRIMARY KEY,
    "bookingId" TEXT NOT NULL REFERENCES "Booking"("id") ON DELETE CASCADE,
    "inspectionReport" TEXT,
    "mechanicNotes" TEXT,
    "beforeImage" TEXT,
    "afterImage" TEXT,
    "checklist" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Supplier" (
    "id" TEXT PRIMARY KEY,
    "companyName" TEXT NOT NULL,
    "contactPerson" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "SparePart" (
    "id" TEXT PRIMARY KEY,
    "sku" TEXT UNIQUE NOT NULL,
    "barcode" TEXT,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "purchasePrice" DOUBLE PRECISION NOT NULL,
    "sellingPrice" DOUBLE PRECISION NOT NULL,
    "supplierId" TEXT REFERENCES "Supplier"("id") ON DELETE SET NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "minStock" INTEGER NOT NULL DEFAULT 5,
    "warehouseLocation" TEXT,
    "image" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "InventoryTransaction" (
    "id" TEXT PRIMARY KEY,
    "sparePartId" TEXT NOT NULL REFERENCES "SparePart"("id") ON DELETE CASCADE,
    "type" TEXT NOT NULL,
    "qty" INTEGER NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Invoice" (
    "id" TEXT PRIMARY KEY,
    "invoiceNumber" TEXT UNIQUE NOT NULL,
    "bookingId" TEXT UNIQUE NOT NULL REFERENCES "Booking"("id") ON DELETE CASCADE,
    "customerId" TEXT NOT NULL REFERENCES "Customer"("id") ON DELETE CASCADE,
    "subtotal" DOUBLE PRECISION NOT NULL,
    "taxAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "discountAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "grandTotal" DOUBLE PRECISION NOT NULL,
    "paymentStatus" TEXT NOT NULL DEFAULT 'UNPAID',
    "paymentMethod" TEXT,
    "paidAt" TIMESTAMP WITH TIME ZONE,
    "qrCodeUrl" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Payment" (
    "id" TEXT PRIMARY KEY,
    "invoiceId" TEXT NOT NULL REFERENCES "Invoice"("id") ON DELETE CASCADE,
    "amount" DOUBLE PRECISION NOT NULL,
    "method" TEXT NOT NULL,
    "referenceNo" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Notification" (
    "id" TEXT PRIMARY KEY,
    "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'INFO',
    "isRead" BOOLEAN NOT NULL DEFAULT FALSE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Voucher" (
    "id" TEXT PRIMARY KEY,
    "code" TEXT UNIQUE NOT NULL,
    "discountAmount" DOUBLE PRECISION NOT NULL,
    "minSpend" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "validUntil" TIMESTAMP WITH TIME ZONE NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Setting" (
    "id" TEXT PRIMARY KEY,
    "key" TEXT UNIQUE NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ActivityLog" (
    "id" TEXT PRIMARY KEY,
    "userId" TEXT REFERENCES "User"("id") ON DELETE SET NULL,
    "action" TEXT NOT NULL,
    "details" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- 3. INSERT SEED DATA
-- Default password: password123 (bcrypt hash: $2a$10$wE3/nlyXF0R9wF87l0vj/e5G1J9oF0pW8fL8pB0uH.Xw7jUq3mEvi)
-- ==============================================================================

-- USERS
INSERT INTO "User" ("id", "email", "passwordHash", "name", "role", "avatar", "phone") VALUES
('usr_01', 'admin@garasi.id', '$2a$10$wE3/nlyXF0R9wF87l0vj/e5G1J9oF0pW8fL8pB0uH.Xw7jUq3mEvi', 'Alexander Wright', 'ADMIN', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', '+62 812-9000-8888'),
('usr_02', 'budi@gmail.com', '$2a$10$wE3/nlyXF0R9wF87l0vj/e5G1J9oF0pW8fL8pB0uH.Xw7jUq3mEvi', 'Budi Santoso', 'CUSTOMER', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', '0896-3659-7402'),
('usr_03', 'dian.sastrowardoyo@gmail.com', '$2a$10$wE3/nlyXF0R9wF87l0vj/e5G1J9oF0pW8fL8pB0uH.Xw7jUq3mEvi', 'Dian Sastrowardoyo', 'CUSTOMER', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150', '+62 813-8877-6655');

-- CUSTOMER PROFILES
INSERT INTO "Customer" ("id", "userId", "phone", "address", "loyaltyPoints", "referralCode") VALUES
('cust_01', 'usr_02', '0896-3659-7402', 'Kebayoran Baru, Jakarta Selatan', 350, 'GARASI-BUDI99'),
('cust_02', 'usr_03', '+62 813-8877-6655', 'Pondok Indah, Jakarta Selatan', 800, 'GARASI-DIAN88');

-- VEHICLES
INSERT INTO "Vehicle" ("id", "customerId", "type", "brand", "model", "variant", "year", "color", "plateNumber", "vin", "engineNumber", "transmission", "fuelType", "mileage", "photo") VALUES
('veh_01', 'cust_01', 'CAR', 'Porsche', '911 GT3 RS', '4.0 Flat-6', 2023, 'Jet Black Metallic', 'B 911 PAS', 'WP0ZZZ99ZLS198273', 'MA177-8902', 'DCT', 'PETROL', 4200, 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'),
('veh_02', 'cust_01', 'CAR', 'BMW', 'M4 Competition', 'xDrive G82', 2024, 'Isle of Man Green', 'B 1234 GRS', 'WBS43AY090FP12345', 'S58B30T0', 'AUTOMATIC', 'PETROL', 2100, 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'),
('veh_03', 'cust_01', 'MOTORCYCLE', 'Yamaha', 'NMAX 155 Connected', 'ABS Version', 2024, 'Matte Black', 'B 911 PAS', 'MH3SG3110NK129845', 'G3J1E-0892', 'CVT', 'PETROL', 3500, 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800'),
('veh_04', 'cust_01', 'MOTORCYCLE', 'Honda', 'Vario 160', 'eSP+ CBS', 2024, 'Grande Matte White', 'B 3456 VAR', 'MH1KF1110PK348190', 'KF11E-1092', 'CVT', 'PETROL', 1800, 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800'),
('veh_05', 'cust_02', 'CAR', 'Mercedes-AMG', 'G63', 'V8 BiTurbo', 2023, 'Obsidian Black', 'B 63 AMG', 'W1N4632761X234567', 'M177-4321', 'AUTOMATIC', 'PETROL', 7800, 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800');

-- SERVICE CATEGORIES
INSERT INTO "ServiceCategory" ("id", "name", "description", "icon") VALUES
('cat_01', 'Perawatan Mesin & Powertrain', 'Servis berkala, tune-up, kalibrasi ECU, dan ganti oli performa tinggi.', 'Wrench'),
('cat_02', 'Pengereman & Kaki-kaki', 'Upgrade kaliper Brembo, rotor disc ceramic, suspensi coilover, dan balancing.', 'Disc'),
('cat_03', 'Detailing & Proteksi Cat', 'Nano ceramic coating 9H, paint protection film (PPF), dan interior grooming.', 'Sparkles'),
('cat_04', 'Diagnostik & Transmisi', 'Scan OBD-II dealer level, kuras oli matic DCT/CVT, dan electrical troubleshooting.', 'Cpu');

-- SERVICES
INSERT INTO "Service" ("id", "categoryId", "name", "description", "price", "estimatedMinutes", "isPopular", "image") VALUES
('srv_01', 'cat_01', 'Servis Berkala & Ganti Oli Motul 300V', 'Penggantian oli mesin ester core, filter oli orisinal, serta 50 titik inspeksi multi-point.', 1850000, 90, TRUE, 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600'),
('srv_02', 'cat_01', 'Tune Up Performa & Dyno Scan', 'Pembersihan injektor ultrasonik, kalibrasi AFR, uji dyno wheel power, dan diagnosa ECU.', 1250000, 120, TRUE, 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600'),
('srv_03', 'cat_02', 'Paket Pengereman Brembo Presisi', 'Penggantian kampas rem keramik, skimming rotor disc, dan kuras minyak rem DOT 5.1.', 2450000, 150, TRUE, 'https://images.unsplash.com/photo-1600793575654-910699b5e4d4?w=600'),
('srv_04', 'cat_03', '9H Nano Ceramic Coating 3-Layers', 'Paint correction 3-tahap, proteksi hidrofobik 3 lapisan dengan garansi kilau 3 tahun.', 4800000, 360, TRUE, 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600'),
('srv_05', 'cat_04', 'Kuras Oli Transmisi Dual-Clutch (DCT)', 'Flush total pelumas transmisi dengan mesin ATF changer otomatis & kalibrasi mekatronik.', 2150000, 90, FALSE, 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600'),
('srv_06', 'cat_02', 'Spooring 3D Komputer & Finish Balancing', 'Penyetelan sudut camber, caster, toe dengan sensor laser 3D untuk stabilitas kecepatan tinggi.', 450000, 60, FALSE, 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?w=600');

-- SUPPLIERS
INSERT INTO "Supplier" ("id", "companyName", "contactPerson", "email", "phone", "address") VALUES
('sup_01', 'Brembo Racing Indonesia Official', 'Rian Hidayat', 'sales@brembo-id.com', '+62 21 5566 7788', 'Kawasan Industri Pulogadung, Jakarta Timur'),
('sup_02', 'Motul Lubricants Distributor', 'Dewi Lestari', 'order@motulindonesia.co.id', '+62 21 8899 1122', 'Cikarang Industrial Estate, Bekasi'),
('sup_03', 'Michelin Motorsport Partner', 'Bambang Wijaya', 'contact@michelin-racing.id', '+62 21 7788 3344', 'Sunter Jaya, Jakarta Utara');

-- SPARE PARTS
INSERT INTO "SparePart" ("id", "sku", "barcode", "name", "category", "brand", "purchasePrice", "sellingPrice", "supplierId", "stock", "minStock", "warehouseLocation") VALUES
('prt_01', 'BRK-BRE-001', '801234567890', 'Brembo Ceramic Brake Pads Front 911/M4', 'Brake System', 'Brembo', 1450000, 1950000, 'sup_01', 12, 4, 'Rak A-01'),
('prt_02', 'OIL-MOT-300V', '337465023819', 'Motul 300V 5W-40 Factory Line (2 Liter)', 'Lubricants', 'Motul', 420000, 580000, 'sup_02', 34, 10, 'Rak B-03'),
('prt_03', 'FLT-KN-HP100', '024844001923', 'K&N High-Flow Performance Oil Filter', 'Filters', 'K&N Filters', 210000, 320000, 'sup_02', 20, 5, 'Rak B-01'),
('prt_04', 'SPK-NGK-LSR', '087295149982', 'NGK Laser Iridium Spark Plug SILZKBR8D8S', 'Ignition', 'NGK', 160000, 240000, 'sup_01', 28, 8, 'Rak C-02');

-- BOOKINGS
INSERT INTO "Booking" ("id", "bookingNumber", "customerId", "vehicleId", "status", "date", "timeSlot", "mechanicName", "bayNumber", "notes", "totalAmount") VALUES
('bok_01', 'BK-98214', 'cust_01', 'veh_01', 'REPAIR', '2026-12-01', '10:30 AM', 'Hendra Setiawan (Master Porsche)', 'Bay 01 (Dyno)', 'Servis berkala + persiapan track day Sirkuit Mandalika.', 1850000),
('bok_02', 'BK-98215', 'cust_01', 'veh_03', 'WAITING', '2026-12-02', '09:00 AM', 'Ahmad Rizki', 'Bay 04 (Bike)', 'Ganti oli rutin Motul + cek getaran rem depan.', 750000);

-- BOOKING SERVICES
INSERT INTO "BookingService" ("id", "bookingId", "serviceId", "price") VALUES
('bs_01', 'bok_01', 'srv_01', 1850000),
('bs_02', 'bok_02', 'srv_01', 750000);

-- REPAIR PROGRESS
INSERT INTO "RepairProgress" ("id", "bookingId", "stage", "title", "description", "completedBy") VALUES
('rp_01', 'bok_01', 'INSPECTION', 'Inspeksi Awal Multi-Point 50 Titik Selesai', 'Kondisi oli lama hitam pekat, ketebalan kampas rem depan sisa 40%.', 'Hendra Setiawan'),
('rp_02', 'bok_01', 'REPAIR', 'Sedang Pengerjaan Penggantian Pelumas Motul 300V', 'Proses flush ruang mesin dan pengisian oli baru 8.5 Liter.', 'Hendra Setiawan');

-- INVOICES
INSERT INTO "Invoice" ("id", "invoiceNumber", "bookingId", "customerId", "subtotal", "taxAmount", "discountAmount", "grandTotal", "paymentStatus", "paymentMethod") VALUES
('inv_01', 'INV-2026-001', 'bok_01', 'cust_01', 1850000, 203500, 0, 2053500, 'UNPAID', 'QRIS');

-- SETTINGS
INSERT INTO "Setting" ("id", "key", "value") VALUES
('set_01', 'WORKSHOP_NAME', 'GARASI+ Luxury Supercar & Superbike Specialist'),
('set_02', 'WORKSHOP_PHONE', '0896-3659-7402'),
('set_03', 'WORKSHOP_ADDRESS', 'Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan');

-- ==============================================================================
-- SEED DATA & SCHEMA SETUP COMPLETE!
-- All tables and initial records have been created in Supabase PostgreSQL.
-- ==============================================================================
