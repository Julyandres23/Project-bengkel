import { Calendar, ChevronRight, Clock, Wrench } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const BookingsListScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getBookings();
      setBookings(data);
    } catch (e) {
      console.log('Error fetching bookings', e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Riwayat & Status Servis" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadBookings} tintColor={COLORS.accent} />}
      >
        {bookings.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Calendar size={36} color={COLORS.textMuted} style={{ marginBottom: SPACING.xs }} />
            <Text style={styles.emptyTitle}>Belum Ada Reservasi</Text>
            <Text style={styles.emptyDesc}>Seluruh riwayat pengerjaan kendaraan Anda akan tampil di halaman ini.</Text>
          </Card>
        ) : (
          bookings.map((bk) => (
            <TouchableOpacity
              key={bk.id}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('BookingDetail', { booking: bk })}
            >
              <Card style={styles.bookingCard}>
                <View style={styles.headerRow}>
                  <Text style={styles.bookingNumber}>{bk.bookingNumber}</Text>
                  <Badge status={bk.status} />
                </View>

                <Text style={styles.vehicleName}>{bk.vehicleName}</Text>
                
                <View style={styles.infoRow}>
                  <Clock size={13} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                  <Text style={styles.infoText}>{bk.date} • {bk.timeSlot}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.footerRow}>
                  <View>
                    <Text style={styles.mechanicLabel}>Mekanik / Location</Text>
                    <Text style={styles.mechanicVal}>{bk.mechanicName || 'Tim Garasi+'} ({bk.bayNumber || 'Pit Stop'})</Text>
                  </View>
                  <View style={styles.detailBtn}>
                    <Text style={styles.detailBtnText}>Detail Timeline</Text>
                    <ChevronRight size={16} color={COLORS.secondary} />
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))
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
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
  bookingCard: {
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  bookingNumber: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mechanicLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },
  mechanicVal: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 1,
  },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailBtnText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '700',
    marginRight: 2,
  },
});
