import { Calendar, Car, Check, ChevronRight, Clock, ShieldCheck, Wrench } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const BookServiceScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);
  
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [bookingDate, setBookingDate] = useState('2026-08-16');
  const [bookingTime, setBookingTime] = useState('09:00 AM');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadOptions();
  }, []);

  const loadOptions = async () => {
    const vData = await apiService.getVehicles();
    const sData = await apiService.getServices();
    setVehicles(vData);
    setServices(sData);
    if (vData.length > 0) setSelectedVehicle(vData[0]);
  };

  const toggleService = (srv) => {
    if (selectedServices.find(s => s.id === srv.id)) {
      setSelectedServices(selectedServices.filter(s => s.id !== srv.id));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const handleConfirmBooking = async () => {
    if (!selectedVehicle) {
      Alert.alert('Perhatian', 'Pilih kendaraan terlebih dahulu.');
      return;
    }
    if (selectedServices.length === 0) {
      Alert.alert('Perhatian', 'Pilih minimal satu layanan servis.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        vehicleId: selectedVehicle.id,
        vehicleName: `${selectedVehicle.brand} ${selectedVehicle.model} (${selectedVehicle.plateNumber})`,
        services: selectedServices,
        totalAmount: totalPrice,
        date: bookingDate,
        timeSlot: bookingTime,
        notes: notes,
      };

      await apiService.createBooking(payload);
      Alert.alert('Reservasi Berhasil!', 'Jadwal servis Anda telah terdaftar. Tim advisor kami akan menghubungi Anda.', [
        { text: 'OK', onPress: () => navigation.navigate('BookingsTab') }
      ]);
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat memproses booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Reservasi Servis" />
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Step Indicator Header */}
        <View style={styles.stepHeader}>
          {[1, 2, 3, 4].map((i) => (
            <React.Fragment key={i}>
              <View style={[styles.stepDot, step >= i && styles.stepDotActive]}>
                <Text style={[styles.stepDotText, step >= i && styles.stepDotTextActive]}>{i}</Text>
              </View>
              {i < 4 && <View style={[styles.stepLine, step > i && styles.stepLineActive]} />}
            </React.Fragment>
          ))}
        </View>

        {/* STEP 1: SELECT VEHICLE */}
        {step === 1 && (
          <View>
            <Text style={styles.stepTitle}>Langkah 1: Pilih Kendaraan Anda</Text>
            <Text style={styles.stepSubtitle}>Pilih mobil atau motor dari garasi terdaftar Anda</Text>

            {vehicles.map((v) => {
              const isSelected = selectedVehicle?.id === v.id;
              return (
                <TouchableOpacity
                  key={v.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedVehicle(v)}
                >
                  <Card style={[styles.selectCard, isSelected && styles.selectCardActive]}>
                    <View style={styles.selectCardRow}>
                      <View style={[styles.iconBox, isSelected && { backgroundColor: COLORS.accent }]}>
                        <Car size={24} color={isSelected ? '#FFF' : COLORS.textMuted} />
                      </View>
                      <View style={{ flex: 1, marginLeft: SPACING.md }}>
                        <Text style={styles.vehPlate}>{v.plateNumber}</Text>
                        <Text style={styles.vehName}>{v.brand} {v.model}</Text>
                        <Text style={styles.vehSub}>{v.year} • {v.fuelType} • {v.transmission}</Text>
                      </View>
                      {isSelected && <Check size={20} color={COLORS.accent} />}
                    </View>
                  </Card>
                </TouchableOpacity>
              );
            })}

            <Button
              title="LANJUTKAN KE PILIH LAYANAN →"
              variant="accent"
              onPress={() => setStep(2)}
              disabled={!selectedVehicle}
              style={{ marginTop: SPACING.lg }}
            />
          </View>
        )}

        {/* STEP 2: SELECT SERVICES */}
        {step === 2 && (
          <View>
            <Text style={styles.stepTitle}>Langkah 2: Pilih Layanan Servis</Text>
            <Text style={styles.stepSubtitle}>Pilih paket perawatan yang dibutuhkan kendaraan Anda</Text>

            {services.map((srv) => {
              const isChecked = !!selectedServices.find(s => s.id === srv.id);
              return (
                <TouchableOpacity
                  key={srv.id}
                  activeOpacity={0.8}
                  onPress={() => toggleService(srv)}
                >
                  <Card style={[styles.selectCard, isChecked && styles.selectCardActive]}>
                    <View style={styles.selectCardRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.srvCategory}>{srv.categoryName || 'Maintenance'}</Text>
                        <Text style={styles.srvName}>{srv.name}</Text>
                        <Text style={styles.srvDesc}>{srv.description}</Text>
                        <Text style={styles.srvPrice}>Rp {srv.price.toLocaleString('id-ID')}</Text>
                      </View>
                      <View style={[styles.checkbox, isChecked && styles.checkboxActive]}>
                        {isChecked && <Check size={16} color="#FFF" />}
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              );
            })}

            <View style={styles.priceFooterSummary}>
              <Text style={styles.priceSummaryLabel}>Total Estimasi:</Text>
              <Text style={styles.priceSummaryValue}>Rp {totalPrice.toLocaleString('id-ID')}</Text>
            </View>

            <View style={styles.btnNavRow}>
              <Button title="← KEMBALI" variant="outline" onPress={() => setStep(1)} style={{ flex: 1, marginRight: SPACING.xs }} />
              <Button title="LANJUTKAN →" variant="accent" onPress={() => setStep(3)} disabled={selectedServices.length === 0} style={{ flex: 1, marginLeft: SPACING.xs }} />
            </View>
          </View>
        )}

        {/* STEP 3: SELECT DATE & TIME */}
        {step === 3 && (
          <View>
            <Text style={styles.stepTitle}>Langkah 3: Tanggal & Waktu Kedatangan</Text>
            <Text style={styles.stepSubtitle}>Pilih waktu kedatangan yang paling nyaman untuk Anda</Text>

            <Input
              label="Tanggal Kedatangan (YYYY-MM-DD)"
              value={bookingDate}
              onChangeText={setBookingDate}
              placeholder="2026-08-16"
              icon={<Calendar size={18} color={COLORS.textMuted} />}
            />

            <Text style={styles.slotLabel}>Pilih Jam Slot Kedatangan:</Text>
            <View style={styles.timeSlotGrid}>
              {['09:00 AM', '10:30 AM', '01:00 PM', '03:00 PM', '04:30 PM'].map((slot) => {
                const isSelected = bookingTime === slot;
                return (
                  <TouchableOpacity
                    key={slot}
                    onPress={() => setBookingTime(slot)}
                    style={[styles.timeSlotItem, isSelected && styles.timeSlotActive]}
                  >
                    <Clock size={14} color={isSelected ? '#FFF' : COLORS.textMuted} style={{ marginRight: 4 }} />
                    <Text style={[styles.timeSlotText, isSelected && styles.timeSlotTextActive]}>{slot}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Input
              label="Catatan Tambahan Keluhan (Opsional)"
              value={notes}
              onChangeText={setNotes}
              placeholder="misal: Ada suara getaran di bagian mesin saat 80 km/jam"
              multiline
            />

            <View style={styles.btnNavRow}>
              <Button title="← KEMBALI" variant="outline" onPress={() => setStep(2)} style={{ flex: 1, marginRight: SPACING.xs }} />
              <Button title="LANJUTKAN →" variant="accent" onPress={() => setStep(4)} style={{ flex: 1, marginLeft: SPACING.xs }} />
            </View>
          </View>
        )}

        {/* STEP 4: REVIEW & CONFIRM */}
        {step === 4 && (
          <View>
            <Text style={styles.stepTitle}>Langkah 4: Konfirmasi Reservasi</Text>
            <Text style={styles.stepSubtitle}>Periksa kembali rincian pemesanan Anda sebelum konfirmasi</Text>

            <Card style={{ borderColor: COLORS.accent, borderWidth: 1 }}>
              <Text style={styles.reviewLabel}>KENDARAAN PILIHAN</Text>
              <Text style={styles.reviewValue}>{selectedVehicle?.brand} {selectedVehicle?.model} ({selectedVehicle?.plateNumber})</Text>

              <Text style={[styles.reviewLabel, { marginTop: SPACING.md }]}>WAKTU KEDATANGAN</Text>
              <Text style={styles.reviewValue}>{bookingDate} jam {bookingTime}</Text>

              <Text style={[styles.reviewLabel, { marginTop: SPACING.md }]}>PAKET SERVIS PILIHAN</Text>
              {selectedServices.map((s) => (
                <View key={s.id} style={styles.reviewServiceRow}>
                  <Text style={styles.reviewServiceName}>• {s.name}</Text>
                  <Text style={styles.reviewServicePrice}>Rp {s.price.toLocaleString('id-ID')}</Text>
                </View>
              ))}

              <View style={styles.divider} />
              <View style={styles.reviewTotalRow}>
                <Text style={styles.reviewTotalLabel}>TOTAL BIAYA ESTIMASI</Text>
                <Text style={styles.reviewTotalValue}>Rp {totalPrice.toLocaleString('id-ID')}</Text>
              </View>
            </Card>

            <View style={styles.btnNavRow}>
              <Button title="← KEMBALI" variant="outline" onPress={() => setStep(3)} style={{ flex: 1, marginRight: SPACING.xs }} />
              <Button title="KONFIRMASI RESERVASI" variant="accent" loading={submitting} onPress={handleConfirmBooking} style={{ flex: 1.5, marginLeft: SPACING.xs }} />
            </View>
          </View>
        )}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.cardSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  stepDotText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  stepDotTextActive: {
    color: '#FFF',
  },
  stepLine: {
    width: 30,
    height: 2,
    backgroundColor: COLORS.border,
    marginHorizontal: 4,
  },
  stepLineActive: {
    backgroundColor: COLORS.accent,
  },
  stepTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  stepSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: SPACING.lg,
    marginTop: 2,
  },
  selectCard: {
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  selectCardActive: {
    borderColor: COLORS.accent,
    backgroundColor: 'rgba(249, 115, 22, 0.08)',
  },
  selectCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cardSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehPlate: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  vehName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  vehSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  srvCategory: {
    color: COLORS.secondary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  srvName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  srvDesc: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  srvPrice: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 6,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.md,
  },
  checkboxActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  priceFooterSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  priceSummaryLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  priceSummaryValue: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '800',
  },
  btnNavRow: {
    flexDirection: 'row',
    marginTop: SPACING.md,
  },
  slotLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  timeSlotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.lg,
  },
  timeSlotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  timeSlotActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  timeSlotText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  timeSlotTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  reviewLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  reviewValue: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  reviewServiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  reviewServiceName: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  reviewServicePrice: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  reviewTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewTotalLabel: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  reviewTotalValue: {
    color: COLORS.accent,
    fontSize: 20,
    fontWeight: '900',
  },
});
