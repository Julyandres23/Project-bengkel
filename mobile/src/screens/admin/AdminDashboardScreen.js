import { AlertTriangle, Calendar, DollarSign, Package, Shield, Users, Wrench } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { StatCard } from '../../components/ui/StatCard';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminDashboardScreen = ({ navigation }) => {
  const [finance, setFinance] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [spareParts, setSpareParts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setRefreshing(true);
    try {
      const fData = await apiService.getFinance();
      const bData = await apiService.getBookings();
      const sData = await apiService.getSpareParts();
      setFinance(fData);
      setBookings(bData);
      setSpareParts(sData);
    } catch (e) {
      console.log('Error loading admin dashboard', e);
    } finally {
      setRefreshing(false);
    }
  };

  const activeRepairs = bookings.filter(b => ['INSPECTION', 'REPAIR', 'QUALITY_CHECK'].includes(b.status));
  const lowStockParts = spareParts.filter(sp => sp.stock <= sp.minStock);

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadAdminData} tintColor={COLORS.accent} />}
      >
        {/* Admin Dashboard Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Shield size={18} color={COLORS.accent} />
          </View>
          <View>
            <Text style={styles.bannerTitle}>Garasi+ Management Console</Text>
            <Text style={styles.bannerSub}>Overview Workshop Operations & Inventory</Text>
          </View>
        </View>

        {/* Financial KPI Row */}
        <View style={styles.kpiRow}>
          <StatCard
            title="PENDAPATAN BULANAN"
            value={`Rp ${(finance?.totalRevenue / 1000000 || 48.5).toFixed(1)}M`}
            subtitle="Target Rp 60M (80.8%)"
            icon={<DollarSign size={18} color={COLORS.success} />}
            accentColor={COLORS.success}
          />
          <StatCard
            title="REPAIR AKTIF"
            value={activeRepairs.length.toString()}
            subtitle="Dalam Pengerjaan Pit"
            icon={<Wrench size={18} color={COLORS.accent} />}
            accentColor={COLORS.accent}
          />
        </View>

        {/* Low Stock Warning Banner */}
        {lowStockParts.length > 0 && (
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('AdminSpareParts')}>
            <Card style={styles.warningCard}>
              <View style={styles.warningRow}>
                <AlertTriangle size={20} color={COLORS.warning} style={{ marginRight: SPACING.sm }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.warningTitle}>Peringatan Stok Suku Cadang Penipis!</Text>
                  <Text style={styles.warningSub}>
                    {lowStockParts.length} barang di bawah batas minimum (termasuk {lowStockParts[0]?.name}).
                  </Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        )}

        {/* Active Workshop Repairs */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pengerjaan Pit Stop Berlangsung</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AdminBookings')}>
            <Text style={styles.sectionLink}>Kelola Semua ({bookings.length})</Text>
          </TouchableOpacity>
        </View>

        {activeRepairs.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyText}>Tidak ada kendaraan sedang diperbaiki saat ini.</Text>
          </Card>
        ) : (
          activeRepairs.map((bk) => (
            <Card key={bk.id} style={styles.repairCard}>
              <View style={styles.repairHeader}>
                <Text style={styles.repairBookingNo}>{bk.bookingNumber}</Text>
                <Badge status={bk.status} />
              </View>

              <Text style={styles.repairVehicle}>{bk.vehicleName}</Text>
              <Text style={styles.repairCustomer}>Pelanggan: {bk.customerName || 'Budi Santoso'}</Text>

              <View style={styles.repairFooter}>
                <Text style={styles.repairMechanic}>
                  {bk.bayNumber || 'Pit #01'} • {bk.mechanicName || 'Mekanik'}
                </Text>
                <Button
                  title="Update Status"
                  variant="accent"
                  size="sm"
                  onPress={() => navigation.navigate('AdminBookings')}
                />
              </View>
            </Card>
          ))
        )}

        {/* Admin Navigation Quick Menu */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Modul Manajemen Workshop</Text>
        </View>

        <View style={styles.adminGrid}>
          <TouchableOpacity style={styles.adminGridItem} onPress={() => navigation.navigate('AdminBookings')}>
            <Calendar size={24} color={COLORS.secondary} />
            <Text style={styles.adminGridText}>Kelola Booking</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.adminGridItem} onPress={() => navigation.navigate('AdminRepairs')}>
            <Wrench size={24} color={COLORS.accent} />
            <Text style={styles.adminGridText}>Pit Stop Repairs</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.adminGridItem} onPress={() => navigation.navigate('AdminSpareParts')}>
            <Package size={24} color={COLORS.warning} />
            <Text style={styles.adminGridText}>Stok Part & Spare</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.adminGridItem} onPress={() => navigation.navigate('AdminCustomers')}>
            <Users size={24} color={COLORS.success} />
            <Text style={styles.adminGridText}>Data Pelanggan</Text>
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  bannerBadge: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  bannerTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  bannerSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  kpiRow: {
    flexDirection: 'row',
    marginHorizontal: -SPACING.xs,
  },
  warningCard: {
    borderColor: COLORS.warning,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningTitle: {
    color: COLORS.warning,
    fontSize: 13,
    fontWeight: '800',
  },
  warningSub: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.lg,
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
  emptyCard: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  emptyText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  repairCard: {
    marginBottom: SPACING.md,
  },
  repairHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  repairBookingNo: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '800',
  },
  repairVehicle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  repairCustomer: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  repairFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  repairMechanic: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  adminGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  adminGridItem: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  adminGridText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
});
