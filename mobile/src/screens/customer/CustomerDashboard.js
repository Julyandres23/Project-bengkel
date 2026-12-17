import { Award, Calendar, Car, ChevronRight, Clock, PlusCircle, Wrench } from 'lucide-react-native';
import React, { useContext, useEffect, useState } from 'react';
import { Image, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { StatCard } from '../../components/ui/StatCard';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { AuthContext } from '../../context/AuthContext';
import { apiService } from '../../services/api';

export const CustomerDashboard = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setRefreshing(true);
    try {
      const vData = await apiService.getVehicles();
      const bData = await apiService.getBookings();
      setVehicles(vData);
      setBookings(bData);
    } catch (e) {
      console.log('Error loading dashboard data', e);
    } finally {
      setRefreshing(false);
    }
  };

  const activeBooking = bookings.find(b => ['WAITING', 'CONFIRMED', 'INSPECTION', 'REPAIR', 'QUALITY_CHECK', 'READY_PICKUP'].includes(b.status));
  const points = user?.customerProfile?.loyaltyPoints || 350;

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor={COLORS.accent} />}
      >
        {/* Welcome Greeting Banner */}
        <View style={styles.welcomeBanner}>
          <View style={styles.welcomeLeft}>
            <Text style={styles.welcomeSubtitle}>Selamat Datang Kemball,</Text>
            <Text style={styles.welcomeTitle}>{user?.name || 'Budi Santoso'}</Text>
            <View style={styles.pointsBadge}>
              <Award size={14} color={COLORS.accent} style={{ marginRight: 4 }} />
              <Text style={styles.pointsText}>{points} Loyalty Points</Text>
            </View>
          </View>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('BookServiceTab')}>
            <View style={styles.bookQuickBtn}>
              <PlusCircle size={18} color="#FFF" style={{ marginRight: 6 }} />
              <Text style={styles.bookQuickText}>Booking</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Active Repair Card Banner */}
        {activeBooking ? (
          <Card style={styles.activeCard}>
            <View style={styles.activeHeader}>
              <View style={styles.activeHeaderLeft}>
                <Clock size={16} color={COLORS.accent} style={{ marginRight: 6 }} />
                <Text style={styles.activeLabel}>Status Pengerjaan Aktif</Text>
              </View>
              <Badge status={activeBooking.status} />
            </View>

            <Text style={styles.activeVehicle}>{activeBooking.vehicleName}</Text>
            <Text style={styles.activeBookingNo}>No. Reservasi: {activeBooking.bookingNumber}</Text>

            <View style={styles.progressContainer}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressBar, { width: activeBooking.status === 'REPAIR' ? '60%' : '25%' }]} />
              </View>
              <Text style={styles.progressSubtext}>
                Mekanik: {activeBooking.mechanicName || 'Tim Garasi+'} • {activeBooking.bayNumber || 'Pit Stop #01'}
              </Text>
            </View>

            <Button
              title="LIHAT DETAIL TIMELINE"
              variant="outline"
              size="sm"
              onPress={() => navigation.navigate('BookingDetail', { booking: activeBooking })}
              style={{ marginTop: SPACING.md }}
            />
          </Card>
        ) : (
          <Card style={styles.noActiveCard}>
            <Wrench size={32} color={COLORS.textMuted} style={{ marginBottom: SPACING.xs }} />
            <Text style={styles.noActiveTitle}>Tidak Ada Servis Berlangsung</Text>
            <Text style={styles.noActiveDesc}>Kendaraan Anda dalam kondisi terbaik. Jadwalkan perawatan rutin sekarang.</Text>
            <Button
              title="BUAT RESERVASI SERVIS"
              variant="primary"
              size="sm"
              onPress={() => navigation.navigate('BookServiceTab')}
              style={{ marginTop: SPACING.md }}
            />
          </Card>
        )}

        {/* KPI Stats */}
        <View style={styles.kpiRow}>
          <StatCard
            title="KENDARAAN"
            value={vehicles.length.toString()}
            subtitle="Mobil & Motor Terdaftar"
            icon={<Car size={18} color={COLORS.secondary} />}
            accentColor={COLORS.secondary}
          />
          <StatCard
            title="TOTAL RESERVASI"
            value={bookings.length.toString()}
            subtitle="Riwayat Perawatan"
            icon={<Calendar size={18} color={COLORS.accent} />}
            accentColor={COLORS.accent}
          />
        </View>

        {/* Garage Vehicles Shortcut */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Garasi Saya</Text>
          <TouchableOpacity onPress={() => navigation.navigate('VehiclesTab')}>
            <Text style={styles.sectionLink}>Lihat Semua ({vehicles.length})</Text>
          </TouchableOpacity>
        </View>

        {vehicles.slice(0, 2).map((v) => (
          <TouchableOpacity
            key={v.id}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('VehiclesTab')}
          >
            <Card style={styles.vehicleCard}>
              <View style={styles.vehicleRow}>
                <Image
                  source={{ uri: v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=300&q=80' }}
                  style={styles.vehicleImage}
                />
                <View style={styles.vehicleInfo}>
                  <Text style={styles.vehiclePlate}>{v.plateNumber}</Text>
                  <Text style={styles.vehicleName}>{v.brand} {v.model}</Text>
                  <Text style={styles.vehicleDetails}>{v.year} • {v.transmission} • {v.mileage.toLocaleString()} km</Text>
                </View>
                <ChevronRight size={20} color={COLORS.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Menu Cepat Pelanggan</Text>
        </View>

        <View style={styles.menuGrid}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('BookServiceTab')}
          >
            <View style={[styles.menuIconBox, { backgroundColor: 'rgba(37, 99, 235, 0.15)' }]}>
              <Calendar size={22} color={COLORS.secondary} />
            </View>
            <Text style={styles.menuText}>Reservasi Servis</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('BookingsTab')}
          >
            <View style={[styles.menuIconBox, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
              <Clock size={22} color={COLORS.accent} />
            </View>
            <Text style={styles.menuText}>Riwayat Servis</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('VehiclesTab')}
          >
            <View style={[styles.menuIconBox, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
              <Car size={22} color={COLORS.success} />
            </View>
            <Text style={styles.menuText}>Garasi Kendaraan</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('InvoicesTab')}
          >
            <View style={[styles.menuIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Award size={22} color="#C084FC" />
            </View>
            <Text style={styles.menuText}>Tagihan & QR</Text>
          </TouchableOpacity>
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
  welcomeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  welcomeSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  welcomeTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginVertical: 2,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  pointsText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '700',
  },
  bookQuickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.md,
  },
  bookQuickText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 13,
  },
  activeCard: {
    borderColor: COLORS.accent,
    borderWidth: 1.5,
  },
  activeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  activeHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  activeVehicle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  activeBookingNo: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  progressContainer: {
    marginTop: SPACING.md,
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.cardSecondary,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.accent,
  },
  progressSubtext: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 6,
  },
  noActiveCard: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  noActiveTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  noActiveDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
    maxWidth: '85%',
  },
  kpiRow: {
    flexDirection: 'row',
    marginHorizontal: -SPACING.xs,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  sectionLink: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  vehicleCard: {
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleImage: {
    width: 60,
    height: 60,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cardSecondary,
  },
  vehicleInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  vehiclePlate: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  vehicleDetails: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuItem: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  menuIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  menuText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
});
