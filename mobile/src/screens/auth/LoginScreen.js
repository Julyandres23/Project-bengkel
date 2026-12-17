import { Lock, Mail, Shield, User, Wrench } from 'lucide-react-native';
import React, { useContext, useState } from 'react';
import { Alert, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { AuthContext } from '../../context/AuthContext';

export const LoginScreen = ({ navigation }) => {
  const { login, switchRole } = useContext(AuthContext);
  const [email, setEmail] = useState('customer@garasi.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Perhatian', 'Mohon isi email dan kata sandi Anda.');
      return;
    }
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.success) {
      Alert.alert('Gagal Masuk', res.message);
    }
  };

  const quickDemoCustomer = async () => {
    await switchRole('CUSTOMER');
  };

  const quickDemoAdmin = async () => {
    await switchRole('ADMIN');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerBox}>
        <View style={styles.logoBadge}>
          <Wrench color={COLORS.accent} size={32} />
        </View>
        <Text style={styles.brandTitle}>
          GARASI<Text style={styles.brandPlus}>+</Text>
        </Text>
        <Text style={styles.brandSubtitle}>LUXURY AUTOMOTIVE WORKSHOP</Text>
      </View>

      <View style={[styles.card, SHADOWS.card]}>
        <Text style={styles.cardTitle}>Masuk ke Akun Anda</Text>
        <Text style={styles.cardDesc}>Kelola reservasi servis & lacak pengerjaan kendaraan Anda</Text>

        <Input
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          placeholder="contoh: customer@garasi.com"
          keyboardType="email-address"
          icon={<Mail size={18} color={COLORS.textMuted} />}
        />

        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan kata sandi"
          secureTextEntry
          icon={<Lock size={18} color={COLORS.textMuted} />}
        />

        <Button
          title="MASUK SEKARANG"
          onPress={handleLogin}
          loading={loading}
          variant="primary"
          style={{ marginTop: SPACING.sm }}
        />

        <View style={styles.demoSection}>
          <Text style={styles.demoTitle}>— ATAU UJI COBA DEMO CEPAT —</Text>
          <View style={styles.demoBtnRow}>
            <TouchableOpacity activeOpacity={0.8} onPress={quickDemoCustomer} style={styles.demoBtnCust}>
              <User size={16} color={COLORS.secondary} style={{ marginRight: 6 }} />
              <Text style={styles.demoCustText}>Demo Customer</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={0.8} onPress={quickDemoAdmin} style={styles.demoBtnAdmin}>
              <Shield size={16} color={COLORS.accent} style={{ marginRight: 6 }} />
              <Text style={styles.demoAdminText}>Demo Admin</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.registerLink}>
          <Text style={styles.registerText}>
            Belum punya akun? <Text style={{ color: COLORS.accent, fontWeight: '700' }}>Daftar Disini</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.xl,
    paddingTop: SPACING.xxl + 20,
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.lg,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  brandTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  brandPlus: {
    color: COLORS.accent,
  },
  brandSubtitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 4,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderColor: COLORS.border,
    borderWidth: 1,
    padding: SPACING.xl,
  },
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  cardDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    marginTop: 4,
  },
  demoSection: {
    marginTop: SPACING.xl,
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'center',
  },
  demoTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
  demoBtnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  demoBtnCust: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.3)',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    marginRight: SPACING.xs,
  },
  demoCustText: {
    color: COLORS.secondary,
    fontWeight: '700',
    fontSize: 13,
  },
  demoBtnAdmin: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.3)',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    marginLeft: SPACING.xs,
  },
  demoAdminText: {
    color: COLORS.accent,
    fontWeight: '700',
    fontSize: 13,
  },
  registerLink: {
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  registerText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});
