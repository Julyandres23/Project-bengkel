import { Lock, Mail, Phone, User, Wrench } from 'lucide-react-native';
import React, { useContext, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';
import { AuthContext } from '../../context/AuthContext';

export const RegisterScreen = ({ navigation }) => {
  const { register } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !phone) {
      Alert.alert('Perhatian', 'Mohon lengkapi seluruh formulir registrasi.');
      return;
    }
    setLoading(true);
    const res = await register({ name, email, phone, password });
    setLoading(false);
    if (!res.success) {
      Alert.alert('Pendaftaran Gagal', res.message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerBox}>
        <View style={styles.logoBadge}>
          <Wrench color={COLORS.accent} size={28} />
        </View>
        <Text style={styles.brandTitle}>
          GARASI<Text style={styles.brandPlus}>+</Text>
        </Text>
        <Text style={styles.brandSubtitle}>REGISTRASI PELANGGAN</Text>
      </View>

      <View style={[styles.card, SHADOWS.card]}>
        <Text style={styles.cardTitle}>Buat Akun Pelanggan</Text>
        <Text style={styles.cardDesc}>Dapatkan kemudahan reservasi & poin reward eksklusif</Text>

        <Input
          label="Nama Lengkap"
          value={name}
          onChangeText={setName}
          placeholder="contoh: Budi Santoso"
          icon={<User size={18} color={COLORS.textMuted} />}
        />

        <Input
          label="Alamat Email"
          value={email}
          onChangeText={setEmail}
          placeholder="nama@email.com"
          keyboardType="email-address"
          icon={<Mail size={18} color={COLORS.textMuted} />}
        />

        <Input
          label="Nomor Telepon / WhatsApp"
          value={phone}
          onChangeText={setPhone}
          placeholder="08123456789"
          keyboardType="phone-pad"
          icon={<Phone size={18} color={COLORS.textMuted} />}
        />

        <Input
          label="Kata Sandi"
          value={password}
          onChangeText={setPassword}
          placeholder="Minimal 6 karakter"
          secureTextEntry
          icon={<Lock size={18} color={COLORS.textMuted} />}
        />

        <Button
          title="DAFTAR AKUN"
          onPress={handleRegister}
          loading={loading}
          variant="accent"
          style={{ marginTop: SPACING.sm }}
        />

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
          <Text style={styles.loginText}>
            Sudah memiliki akun? <Text style={{ color: COLORS.secondary, fontWeight: '700' }}>Masuk Disini</Text>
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
    paddingTop: SPACING.xl + 10,
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  logoBadge: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  brandTitle: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  brandPlus: {
    color: COLORS.accent,
  },
  brandSubtitle: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 2,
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
    fontSize: 18,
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
  loginLink: {
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  loginText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});
