import { Wrench } from 'lucide-react-native';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { AuthContext } from '../../context/AuthContext';

export const Header = ({ title, showBack = false, onBack }) => {
  const { user, isAdmin, switchRole, logout } = useContext(AuthContext);

  const toggleRole = () => {
    switchRole(isAdmin ? 'CUSTOMER' : 'ADMIN');
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.brandContainer}>
          <View style={styles.logoBadge}>
            <Wrench color={COLORS.accent} size={18} />
          </View>
          <View>
            <Text style={styles.brandTitle}>
              GARASI<Text style={styles.brandPlus}>+</Text>
            </Text>
            <Text style={styles.brandSubtitle}>Luxury Workshop</Text>
          </View>
        </View>

        <View style={styles.actionsRight}>
          <TouchableOpacity activeOpacity={0.8} onPress={toggleRole} style={styles.roleToggle}>
            <Text style={styles.roleToggleText}>
              Mode: <Text style={{ color: isAdmin ? COLORS.accent : COLORS.secondary }}>{isAdmin ? 'ADMIN' : 'CUST'}</Text>
            </Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8} onPress={logout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {title && (
        <View style={styles.titleRow}>
          {showBack && (
            <TouchableOpacity onPress={onBack} style={styles.backBtn}>
              <Text style={styles.backText}>← Kembali</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.pageTitle}>{title}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg + 10,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBadge: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  brandTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  brandPlus: {
    color: COLORS.accent,
  },
  brandSubtitle: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  actionsRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleToggle: {
    backgroundColor: COLORS.cardSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    marginRight: SPACING.xs,
  },
  roleToggleText: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  logoutBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  logoutText: {
    color: COLORS.danger,
    fontSize: 11,
    fontWeight: '700',
  },
  titleRow: {
    marginTop: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: SPACING.md,
  },
  backText: {
    color: COLORS.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  pageTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
});
