import { Calendar, Car, Clock, ShieldCheck, User } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Timeline } from '../../components/ui/Timeline';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export const BookingDetailScreen = ({ route, navigation }) => {
  const { booking } = route.params || {};

  if (!booking) return null;

  return (
    <View style={styles.container}>
      <Header title="Detail & Progress" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Main Status Header Card */}
        <Card style={{ borderColor: COLORS.accent, borderWidth: 1 }}>
          <View style={styles.headerRow}>
            <Text style={styles.bookingNumber}>{booking.bookingNumber}</Text>
            <Badge status={booking.status} />
          </View>
          <Text style={styles.vehicleTitle}>{booking.vehicleName}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Calendar size={14} color={COLORS.textMuted} style={{ marginRight: 4 }} />
              <Text style={styles.metaText}>{booking.date}</Text>
            </View>
            <View style={styles.metaItem}>
              <Clock size={14} color={COLORS.textMuted} style={{ marginRight: 4 }} />
              <Text style={styles.metaText}>{booking.timeSlot}</Text>
            </View>
          </View>
        </Card>

        {/* Mechanic & Bay Details */}
        <Card style={styles.infoCard}>
          <Text style={styles.sectionHeaderTitle}>INFORMASI TEKNISI & PENGERJAAN</Text>
          
          <View style={styles.detailItemRow}>
            <User size={16} color={COLORS.secondary} style={{ marginRight: SPACING.sm }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.detailLabel}>Mekanik Penanggung Jawab</Text>
              <Text style={styles.detailVal}>{booking.mechanicName || 'Mekanik Senior Garasi+'}</Text>
            </View>
          </View>

          <View style={styles.detailItemRow}>
            <Car size={16} color={COLORS.accent} style={{ marginRight: SPACING.sm }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.detailLabel}>Lokasi Pit Stop / Bay</Text>
              <Text style={styles.detailVal}>{booking.bayNumber || 'Pit Stop Area #01'}</Text>
            </View>
          </View>

          {booking.notes && (
            <View style={[styles.detailItemRow, { borderBottomWidth: 0 }]}>
              <ShieldCheck size={16} color={COLORS.success} style={{ marginRight: SPACING.sm }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>Catatan Keluhan</Text>
                <Text style={styles.detailVal}>{booking.notes}</Text>
              </View>
            </View>
          )}
        </Card>

        {/* Selected Services Breakdown */}
        <Card style={styles.infoCard}>
          <Text style={styles.sectionHeaderTitle}>PAKET SERVIS DIKERJAKAN</Text>
          {booking.services && booking.services.map((s, i) => (
            <View key={s.id || i} style={styles.serviceItemRow}>
              <Text style={styles.serviceName}>• {s.name}</Text>
              <Text style={styles.servicePrice}>Rp {s.price?.toLocaleString('id-ID')}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Estimasi Biaya</Text>
            <Text style={styles.totalPrice}>Rp {booking.totalAmount?.toLocaleString('id-ID')}</Text>
          </View>
        </Card>

        {/* Live Timeline Steps */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineSectionTitle}>TIMELINE PROGRESS PENGERJAAN REAL-TIME</Text>
          <Timeline steps={booking.progressSteps || []} />
        </View>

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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  bookingNumber: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  vehicleTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  metaText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  infoCard: {
    marginBottom: SPACING.md,
  },
  sectionHeaderTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
  detailItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  detailLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  detailVal: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 1,
  },
  serviceItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  serviceName: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  servicePrice: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalLabel: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  totalPrice: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '900',
  },
  timelineSection: {
    marginTop: SPACING.sm,
  },
  timelineSectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
});
