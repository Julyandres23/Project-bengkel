import { CheckCircle2, DollarSign, PieChart, TrendingUp } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { StatCard } from '../../components/ui/StatCard';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminFinanceScreen = () => {
  const [finance, setFinance] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadFinance();
  }, []);

  const loadFinance = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getFinance();
      setFinance(data);
    } catch (e) {
      console.log('Error fetching finance', e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Laporan Keuangan & Omset" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadFinance} tintColor={COLORS.accent} />}
      >
        <View style={styles.kpiRow}>
          <StatCard
            title="TOTAL OMSET BULAN INI"
            value={`Rp ${(finance?.totalRevenue / 1000000 || 48.5).toFixed(1)}M`}
            subtitle="Target Rp 60M (80.8%)"
            icon={<TrendingUp size={18} color={COLORS.success} />}
            accentColor={COLORS.success}
          />
          <StatCard
            title="INVOICE LUNAS"
            value={(finance?.paidInvoicesCount || 18).toString()}
            subtitle={`${finance?.unpaidInvoicesCount || 3} Belum Dibayar`}
            icon={<CheckCircle2 size={18} color={COLORS.secondary} />}
            accentColor={COLORS.secondary}
          />
        </View>

        <Card style={styles.chartCard}>
          <Text style={styles.cardTitle}>RINGKASAN METRIK KEUANGAN</Text>

          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Total Omset Servis & Spare Part:</Text>
            <Text style={styles.metricVal}>Rp {finance?.totalRevenue?.toLocaleString('id-ID') || '48.500.000'}</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Target Penjualan Bulan Ini:</Text>
            <Text style={styles.metricVal}>Rp {finance?.monthlyTarget?.toLocaleString('id-ID') || '60.000.000'}</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressBar, { width: '80%' }]} />
          </View>

          <Text style={styles.progressText}>80.8% dari target bulanan tercapai</Text>
        </Card>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Riwayat Pembayaran Masuk Terbaru</Text>
        </View>

        {finance?.recentPayments?.map((pm) => (
          <Card key={pm.id} style={styles.paymentCard}>
            <View style={styles.paymentRow}>
              <View>
                <Text style={styles.customerName}>{pm.customerName}</Text>
                <Text style={styles.paymentMeta}>{pm.date} • {pm.method}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.paymentAmount}>+ Rp {pm.amount.toLocaleString('id-ID')}</Text>
                <Badge status={pm.status} />
              </View>
            </View>
          </Card>
        ))}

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
  kpiRow: {
    flexDirection: 'row',
    marginHorizontal: -SPACING.xs,
  },
  chartCard: {
    marginBottom: SPACING.lg,
  },
  cardTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  metricLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  metricVal: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.cardSecondary,
    borderRadius: RADIUS.full,
    marginVertical: SPACING.md,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.success,
  },
  progressText: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  sectionHeader: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  paymentCard: {
    marginBottom: SPACING.sm,
    padding: SPACING.md,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customerName: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '800',
  },
  paymentMeta: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  paymentAmount: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
});
