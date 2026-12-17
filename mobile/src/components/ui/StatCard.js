import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

export const StatCard = ({ title, value, subtitle, icon, accentColor = COLORS.secondary }) => {
  return (
    <View style={[styles.card, SHADOWS.card]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        {icon && <View style={[styles.iconBox, { backgroundColor: `${accentColor}20` }]}>{icon}</View>}
      </View>
      <Text style={styles.value}>{value}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    marginHorizontal: SPACING.xs,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  title: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  iconBox: {
    padding: SPACING.xs + 2,
    borderRadius: RADIUS.sm,
  },
  value: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginVertical: SPACING.xs,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
});
