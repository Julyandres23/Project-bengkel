export const BOOKING_STAGES = [
  { id: 'WAITING', title: 'Menunggu Konfirmasi', desc: 'Booking Anda telah diterima dan sedang dijadwalkan oleh admin' },
  { id: 'CONFIRMED', title: 'Terkonfirmasi', desc: 'Jadwal service dan Service Bay telah dialokasikan' },
  { id: 'INSPECTION', title: 'Inspeksi & Diagnosa', desc: 'Mekanik sedang melakukan pengecekan menyeluruh pada kendaraan' },
  { id: 'REPAIR', title: 'Proses Pengerjaan', desc: 'Perbaikan dan penggantian spare part sedang dilakukan' },
  { id: 'QUALITY_CHECK', title: 'Uji Kualitas (QC)', desc: 'Pengujian performa & pembersihan akhir kendaraan' },
  { id: 'READY_PICKUP', title: 'Siap Diambil', desc: 'Kendaraan sudah siap di-pickup di garasi kami' },
  { id: 'COMPLETED', title: 'Selesai', desc: 'Layanan telah selesai dan pembayaran terkonfirmasi' },
];

export const VEHICLE_TYPES = [
  { id: 'CAR', label: 'Mobil', icon: 'Car' },
  { id: 'MOTORCYCLE', label: 'Sepeda Motor', icon: 'Bike' },
];

export const TRANSMISSION_TYPES = ['AUTOMATIC', 'MANUAL', 'CVT', 'DCT'];
export const FUEL_TYPES = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID'];
