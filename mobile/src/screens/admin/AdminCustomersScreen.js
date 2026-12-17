import { Award, Mail, Phone, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminCustomersScreen = () => {
  const [customers, setCustomers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getCustomers();
      setCustomers(data);
    } catch (e) {
      console.log('Error fetching customers', e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Database Pelanggan" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadCustomers} tintColor={COLORS.accent} />}
      >
        {customers.map((c) => (
          <Card key={c.id} style={styles.card}>
            <View style={styles.headerRow}>
              <View style={styles.avatarBox}>
                <User size={20} color={COLORS.secondary} />
              </View>
              <View style={{ flex: 1, marginLeft: SPACING.md }}>
                <Text style={styles.custName}>{c.name}</Text>
                <View style={styles.pointsBadge}>
                  <Award size={12} color={COLORS.accent} style={{ marginRight: 4 }} />
                  <Text style={styles.pointsText}>{c.loyaltyPoints || 100} Loyalty Points</Text>
                </View>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <Mail size={14} color={COLORS.textMuted} style={{ marginRight: 6 }} />
              <Text style={styles.infoText}>{c.email}</Text>
            </View>

            <View style={styles.infoRow}>
              <Phone size={14} color={COLORS.textMuted} style={{ marginRight: 6 }} />
              <Text style={styles.infoText}>{c.phone}</Text>
            </View>

            {c.address && (
              <Text style={styles.addressText}>Alamat: {c.address}</Text>
            )}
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
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  custName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  pointsText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  addressText: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 4,
  },
});
