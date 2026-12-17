import React from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

export const Card = ({ children, style, variant = 'default' }) => {
  return (
    <View
      style={[
        styles.card,
        variant === 'bordered' && styles.cardBordered,
        variant === 'secondary' && styles.cardSecondary,
        SHADOWS.card,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  cardBordered: {
    borderColor: COLORS.borderLight,
  },
  cardSecondary: {
    backgroundColor: COLORS.cardSecondary,
  },
});
