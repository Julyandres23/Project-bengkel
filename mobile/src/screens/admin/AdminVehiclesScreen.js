import { Car, Fuel, Search, Settings } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminVehiclesScreen = () => {
  const [vehicles, setVehicles] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getVehicles();
      setVehicles(data);
    } catch (e) {
      console.log('Error fetching admin vehicles', e);
    } finally {
      setRefreshing(false);
    }
  };

  const filtered = vehicles.filter(v =>
    v.brand.toLowerCase().includes(search.toLowerCase()) ||
    v.model.toLowerCase().includes(search.toLowerCase()) ||
    v.plateNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header title="Seluruh Kendaraan Terdaftar" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadVehicles} tintColor={COLORS.accent} />}
      >
        <Input
          placeholder="Cari Plat Nomor / Merk / Model..."
          value={search}
          onChangeText={setSearch}
          icon={<Search size={18} color={COLORS.textMuted} />}
        />

        {filtered.map((v) => (
          <Card key={v.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.typeBadge}>
                <Car size={14} color={COLORS.secondary} style={{ marginRight: 4 }} />
                <Text style={styles.typeText}>{v.type}</Text>
              </View>
              <Text style={styles.plateNumber}>{v.plateNumber}</Text>
            </View>

            <Image
              source={{ uri: v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=500&q=80' }}
              style={styles.vehicleBanner}
            />

            <Text style={styles.vehicleName}>{v.brand} {v.model}</Text>
            <Text style={styles.variantText}>{v.variant || 'Standard Spec'} ({v.year})</Text>

            <View style={styles.specGrid}>
              <View style={styles.specItem}>
                <Settings size={12} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                <Text style={styles.specText}>{v.transmission}</Text>
              </View>
              <View style={styles.specItem}>
                <Fuel size={12} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                <Text style={styles.specText}>{v.fuelType}</Text>
              </View>
              <View style={styles.specItem}>
                <Text style={styles.specText}>{v.mileage.toLocaleString()} KM</Text>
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
  card: {
    marginBottom: SPACING.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  typeText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '800',
  },
  plateNumber: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  vehicleBanner: {
    width: '100%',
    height: 120,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cardSecondary,
    marginVertical: SPACING.xs,
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: SPACING.xs,
  },
  variantText: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  specGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardSecondary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
    marginRight: SPACING.xs,
  },
  specText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
});
