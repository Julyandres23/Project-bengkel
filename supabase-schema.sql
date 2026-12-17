-- GARASI+ Supabase PostgreSQL schema
-- Paste this script into Supabase Dashboard > SQL Editor and run it once.

CREATE TABLE IF NOT EXISTS public."user" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email text NOT NULL UNIQUE,
  "passwordHash" text NOT NULL,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'CUSTOMER',
  avatar text,
  phone text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.customer (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId" text NOT NULL UNIQUE REFERENCES public."user"(id) ON DELETE CASCADE ON UPDATE CASCADE,
  phone text NOT NULL,
  address text,
  "loyaltyPoints" integer NOT NULL DEFAULT 0,
  "referralCode" text UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.vehicle (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "customerId" text NOT NULL REFERENCES public.customer(id) ON DELETE CASCADE ON UPDATE CASCADE,
  type text NOT NULL DEFAULT 'CAR',
  brand text NOT NULL,
  model text NOT NULL,
  variant text,
  year integer NOT NULL,
  color text NOT NULL,
  "plateNumber" text NOT NULL,
  vin text,
  "engineNumber" text,
  transmission text NOT NULL DEFAULT 'AUTOMATIC',
  "fuelType" text NOT NULL DEFAULT 'PETROL',
  mileage integer NOT NULL DEFAULT 0,
  photo text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.servicecategory (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL UNIQUE,
  description text,
  icon text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.service (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "categoryId" text NOT NULL REFERENCES public.servicecategory(id) ON DELETE CASCADE ON UPDATE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  price double precision NOT NULL,
  "estimatedMinutes" integer NOT NULL DEFAULT 60,
  "isPopular" boolean NOT NULL DEFAULT false,
  image text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.booking (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "bookingNumber" text NOT NULL UNIQUE,
  "customerId" text NOT NULL REFERENCES public.customer(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "vehicleId" text NOT NULL REFERENCES public.vehicle(id) ON DELETE CASCADE ON UPDATE CASCADE,
  status text NOT NULL DEFAULT 'WAITING',
  date text NOT NULL,
  "timeSlot" text NOT NULL,
  "mechanicName" text,
  "bayNumber" text,
  notes text,
  "totalAmount" double precision NOT NULL DEFAULT 0,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bookingservice (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "bookingId" text NOT NULL REFERENCES public.booking(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "serviceId" text NOT NULL REFERENCES public.service(id) ON DELETE CASCADE ON UPDATE CASCADE,
  price double precision NOT NULL
);

CREATE TABLE IF NOT EXISTS public.repairprogress (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "bookingId" text NOT NULL REFERENCES public.booking(id) ON DELETE CASCADE ON UPDATE CASCADE,
  stage text NOT NULL,
  title text NOT NULL,
  description text,
  timestamp timestamptz NOT NULL DEFAULT now(),
  "completedBy" text
);

CREATE TABLE IF NOT EXISTS public.repairnote (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "bookingId" text NOT NULL REFERENCES public.booking(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "inspectionReport" text,
  "mechanicNotes" text,
  "beforeImage" text,
  "afterImage" text,
  checklist text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.supplier (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "companyName" text NOT NULL,
  "contactPerson" text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sparepart (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  sku text NOT NULL UNIQUE,
  barcode text,
  name text NOT NULL,
  category text NOT NULL,
  brand text NOT NULL,
  "purchasePrice" double precision NOT NULL,
  "sellingPrice" double precision NOT NULL,
  "supplierId" text REFERENCES public.supplier(id) ON DELETE SET NULL ON UPDATE CASCADE,
  stock integer NOT NULL DEFAULT 0,
  "minStock" integer NOT NULL DEFAULT 5,
  "warehouseLocation" text,
  image text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.inventorytransaction (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "sparePartId" text NOT NULL REFERENCES public.sparepart(id) ON DELETE CASCADE ON UPDATE CASCADE,
  type text NOT NULL,
  qty integer NOT NULL,
  notes text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.invoice (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "invoiceNumber" text NOT NULL UNIQUE,
  "bookingId" text NOT NULL UNIQUE REFERENCES public.booking(id) ON DELETE CASCADE ON UPDATE CASCADE,
  "customerId" text NOT NULL REFERENCES public.customer(id) ON DELETE CASCADE ON UPDATE CASCADE,
  subtotal double precision NOT NULL,
  "taxAmount" double precision NOT NULL DEFAULT 0,
  "discountAmount" double precision NOT NULL DEFAULT 0,
  "grandTotal" double precision NOT NULL,
  "paymentStatus" text NOT NULL DEFAULT 'UNPAID',
  "paymentMethod" text,
  "paidAt" timestamptz,
  "qrCodeUrl" text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.payment (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "invoiceId" text NOT NULL REFERENCES public.invoice(id) ON DELETE CASCADE ON UPDATE CASCADE,
  amount double precision NOT NULL,
  method text NOT NULL,
  "referenceNo" text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.notification (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId" text NOT NULL REFERENCES public."user"(id) ON DELETE CASCADE ON UPDATE CASCADE,
  title text NOT NULL,
  message text NOT NULL,
  type text NOT NULL DEFAULT 'INFO',
  "isRead" boolean NOT NULL DEFAULT false,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.voucher (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  code text NOT NULL UNIQUE,
  "discountAmount" double precision NOT NULL,
  "minSpend" double precision NOT NULL DEFAULT 0,
  "validUntil" timestamptz NOT NULL,
  "isActive" boolean NOT NULL DEFAULT true,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.setting (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  key text NOT NULL UNIQUE,
  value text NOT NULL,
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.activitylog (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId" text REFERENCES public."user"(id) ON DELETE SET NULL ON UPDATE CASCADE,
  action text NOT NULL,
  details text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS booking_customer_id_idx ON public.booking("customerId");
CREATE INDEX IF NOT EXISTS booking_vehicle_id_idx ON public.booking("vehicleId");
CREATE INDEX IF NOT EXISTS vehicle_customer_id_idx ON public.vehicle("customerId");
CREATE INDEX IF NOT EXISTS service_category_id_idx ON public.service("categoryId");
CREATE INDEX IF NOT EXISTS bookingservice_booking_id_idx ON public.bookingservice("bookingId");
CREATE INDEX IF NOT EXISTS bookingservice_service_id_idx ON public.bookingservice("serviceId");
CREATE INDEX IF NOT EXISTS repairprogress_booking_id_idx ON public.repairprogress("bookingId");
CREATE INDEX IF NOT EXISTS repairnote_booking_id_idx ON public.repairnote("bookingId");
CREATE INDEX IF NOT EXISTS sparepart_supplier_id_idx ON public.sparepart("supplierId");
CREATE INDEX IF NOT EXISTS inventorytransaction_part_id_idx ON public.inventorytransaction("sparePartId");
CREATE INDEX IF NOT EXISTS invoice_customer_id_idx ON public.invoice("customerId");
CREATE INDEX IF NOT EXISTS payment_invoice_id_idx ON public.payment("invoiceId");
CREATE INDEX IF NOT EXISTS notification_user_id_idx ON public.notification("userId");

ALTER TABLE public."user" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicle ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.servicecategory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookingservice ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.repairprogress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.repairnote ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sparepart ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventorytransaction ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voucher ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.setting ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activitylog ENABLE ROW LEVEL SECURITY;

INSERT INTO public.servicecategory (name, description)
VALUES
  ('MAINTENANCE', 'Perawatan Berkala & Oli'),
  ('PERFORMANCE', 'Diagnosa & Dyno Tuning'),
  ('BRAKES', 'Sistem Pengereman Presisi'),
  ('DETAILING', 'Coating & Paint Correction'),
  ('SUPERBIKE', 'Perawatan Khusus Superbike')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.service ("categoryId", name, description, price, "estimatedMinutes", "isPopular", image)
SELECT category.id, seed.name, seed.description, seed.price, seed.minutes, seed.popular, seed.image
FROM (VALUES
  ('MAINTENANCE', 'Supercar Synthetic Oil & Multi-Point Inspection', 'Penggantian oli sintetis dan pemeriksaan multi-point kendaraan.', 1850000::double precision, 60, true, 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600'),
  ('PERFORMANCE', 'ECU Scanning Dealer Level & Dyno Calibration', 'Diagnosa error code, kalibrasi pembakaran, dan tuning efisiensi.', 1250000::double precision, 90, true, 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600'),
  ('BRAKES', 'Brembo Brake Replacement & Disc Rotor Skimming', 'Penggantian kampas rem dan perataan rotor disc.', 2450000::double precision, 120, true, 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600'),
  ('DETAILING', 'Full Body Nano Ceramic Coating', 'Paint correction dan aplikasi lapisan nano ceramic coating.', 6500000::double precision, 360, true, 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600')
) AS seed(category_name, name, description, price, minutes, popular, image)
JOIN public.servicecategory AS category ON category.name = seed.category_name
WHERE NOT EXISTS (
  SELECT 1 FROM public.service AS existing WHERE existing.name = seed.name
);
