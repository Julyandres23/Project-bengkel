import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminBookingsScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [editStatus, setEditStatus] = useState('REPAIR');
  const [mechanicName, setMechanicName] = useState('');
  const [bayNumber, setBayNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getBookings();
      setBookings(data);
    } catch (e) {
      console.log('Error fetching admin bookings', e);
    } finally {
      setRefreshing(false);
    }
  };

  const openEditModal = (bk) => {
    setSelectedBooking(bk);
    setEditStatus(bk.status);
    setMechanicName(bk.mechanicName || 'Mekanik Hendra');
    setBayNumber(bk.bayNumber || 'Pit Stop #01');
    setModalVisible(true);
  };

  const handleUpdateStatus = async () => {
    if (!selectedBooking) return;
    setSubmitting(true);
    try {
      await apiService.updateBookingStatus(selectedBooking.id, editStatus, mechanicName, bayNumber);
      Alert.alert('Status Diperbarui', `Booking ${selectedBooking.bookingNumber} kini berstatus ${editStatus}.`);
      setModalVisible(false);
      loadBookings();
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat memperbarui status.');
    } finally {
      setSubmitting(false);
    }
  };

  const STATUS_LIST = ['WAITING', 'CONFIRMED', 'INSPECTION', 'REPAIR', 'QUALITY_CHECK', 'READY_PICKUP', 'COMPLETED', 'CANCELLED'];

  return (
    <View style={styles.container}>
      <Header title="Kelola Reservasi & Status" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadBookings} tintColor={COLORS.accent} />}
      >
        {bookings.map((bk) => (
          <Card key={bk.id} style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.bookingNo}>{bk.bookingNumber}</Text>
              <Badge status={bk.status} />
            </View>

            <Text style={styles.vehicleName}>{bk.vehicleName}</Text>
            <Text style={styles.customerName}>Pemilik: {bk.customerName || 'Budi Santoso'} ({bk.customerPhone || '081234567890'})</Text>
            <Text style={styles.scheduleText}>Jadwal: {bk.date} jam {bk.timeSlot}</Text>

            <View style={styles.divider} />

            <View style={styles.mechanicRow}>
              <View>
                <Text style={styles.mechanicLabel}>Mekanik & Bay:</Text>
                <Text style={styles.mechanicVal}>{bk.mechanicName || 'Belum ditugaskan'} • {bk.bayNumber || 'Pit #'}</Text>
              </View>
              <Button
                title="Kelola & Assign"
                variant="accent"
                size="sm"
                onPress={() => openEditModal(bk)}
              />
            </View>
          </Card>
        ))}

        {/* Modal Status Editor */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Update Status & Penugasan</Text>
              <Text style={styles.modalSub}>{selectedBooking?.bookingNumber} - {selectedBooking?.vehicleName}</Text>

              <Text style={styles.label}>Pilih Status Pengerjaan Baru:</Text>
              <View style={styles.statusGrid}>
                {STATUS_LIST.map((st) => (
                  <TouchableOpacity
                    key={st}
                    onPress={() => setEditStatus(st)}
                    style={[styles.statusItem, editStatus === st && styles.statusItemActive]}
                  >
                    <Text style={[styles.statusText, editStatus === st && styles.statusTextActive]}>{st}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Input
                label="Nama Mekanik Penanggung Jawab"
                value={mechanicName}
                onChangeText={setMechanicName}
                placeholder="contoh: Hendra K"
              />

              <Input
                label="Lokasi Bay / Pit Stop"
                value={bayNumber}
                onChangeText={setBayNumber}
                placeholder="contoh: Pit Stop #02"
              />

              <Button
                title="SIMPAN PERUBAHAN STATUS"
                variant="accent"
                loading={submitting}
                onPress={handleUpdateStatus}
                style={{ width: '100%', marginTop: SPACING.md }}
              />

              <Button
                title="Batal"
                variant="ghost"
                onPress={() => setModalVisible(false)}
                style={{ marginTop: SPACING.xs }}
              />
            </View>
          </View>
        </Modal>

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
  card: {
    marginBottom: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  bookingNo: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  customerName: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  scheduleText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  mechanicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mechanicLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  mechanicVal: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderColor: COLORS.border,
    borderWidth: 1,
  },
  modalTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  modalSub: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.md,
  },
  statusItem: {
    backgroundColor: COLORS.cardSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    marginRight: 4,
    marginBottom: 4,
  },
  statusItemActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  statusText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '700',
  },
  statusTextActive: {
    color: '#FFF',
  },
});
