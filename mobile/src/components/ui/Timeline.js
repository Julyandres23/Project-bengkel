import { CheckCircle2, Clock } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export const Timeline = ({ steps = [] }) => {
  return (
    <View style={styles.container}>
      {steps.map((step, idx) => {
        const isLast = idx === steps.length - 1;
        return (
          <View key={step.id || idx} style={styles.itemRow}>
            <View style={styles.leftCol}>
              <View style={[styles.iconDot, styles.iconDotActive]}>
                <CheckCircle2 size={16} color={COLORS.success} />
              </View>
              {!isLast && <View style={styles.verticalLine} />}
            </View>

            <View style={styles.contentCol}>
              <View style={styles.titleHeader}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                {step.timestamp && (
                  <View style={styles.timeBadge}>
                    <Clock size={10} color={COLORS.textMuted} style={{ marginRight: 3 }} />
                    <Text style={styles.timeText}>{step.timestamp}</Text>
                  </View>
                )}
              </View>
              {step.description && <Text style={styles.stepDesc}>{step.description}</Text>}
              {step.completedBy && <Text style={styles.completedByText}>Oleh: {step.completedBy}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.sm,
  },
  itemRow: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  leftCol: {
    alignItems: 'center',
    marginRight: SPACING.md,
    width: 24,
  },
  iconDot: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.full,
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconDotActive: {
    borderColor: COLORS.success,
  },
  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.borderLight,
    marginTop: 4,
    marginBottom: -4,
  },
  contentCol: {
    flex: 1,
    backgroundColor: COLORS.cardSecondary,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  titleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  stepTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  stepDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  completedByText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
  },
});
