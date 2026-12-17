import { Car, Fuel, Plus, Settings } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const VehiclesScreen = ({ navigation }) => {
  const [vehicles, setVehicles] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getVehicles();
      setVehicles(data);
    } catch (e) {
      console.log('Error fetching vehicles', e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Garasi Kendaraan" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadVehicles} tintColor={COLORS.accent} />}
      >
        <View style={styles.headerRow}>
          <Text style={styles.subTitle}>Daftar Mobil & Motor Anda</Text>
          <Button
            title="Tambah Kendaraan"
            variant="accent"
            size="sm"
            icon={<Plus size={14} color="#FFF" />}
            onPress={() => navigation.navigate('AddVehicle')}
          />
        </View>

        {vehicles.map((v) => (
          <Card key={v.id} style={styles.vehicleCard}>
            <View style={styles.cardHeaderRow}>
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

            <View style={styles.cardActions}>
              <Button
                title="Reservasi Servis"
                variant="primary"
                size="sm"
                onPress={() => navigation.navigate('BookServiceTab')}
                style={{ flex: 1 }}
              />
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  subTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  vehicleCard: {
    marginBottom: SPACING.lg,
  },
  cardHeaderRow: {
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
    height: 140,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.cardSecondary,
    marginVertical: SPACING.xs,
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: SPACING.xs,
  },
  variantText: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 1,
  },
  specGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
    paddingTop: SPACING.xs,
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
  cardActions: {
    flexDirection: 'row',
    marginTop: SPACING.xs,
  },
});
