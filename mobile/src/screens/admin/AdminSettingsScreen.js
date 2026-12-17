import { Clock, MapPin, Phone, ShieldCheck, Sliders } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminSettingsScreen = () => {
  const [workshopName, setWorkshopName] = useState('GARASI+ Luxury Workshop');
  const [address, setAddress] = useState('Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama');
  const [phone, setPhone] = useState('0896-3659-7402');
  const [email, setEmail] = useState('info@garasiplus.co.id');
  const [openingHours, setOpeningHours] = useState('Senin - Sabtu (08:00 - 18:00 WIB)');
  const [taxPercentage, setTaxPercentage] = useState('11');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await apiService.getSettings();
      if (data) {
        if (data.workshopName) setWorkshopName(data.workshopName);
        if (data.address) setAddress(data.address);
        if (data.phone) setPhone(data.phone);
        if (data.email) setEmail(data.email);
        if (data.openingHours) setOpeningHours(data.openingHours);
        if (data.taxPercentage) setTaxPercentage(data.taxPercentage.toString());
      }
    } catch (e) {
      console.log('Error loading settings', e);
    }
  };

  const handleSaveSettings = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      Alert.alert('Tersimpan', 'Pengaturan profil workshop telah diperbarui.');
    }, 600);
  };

  return (
    <View style={styles.container}>
      <Header title="Pengaturan Bengkel" />
      <ScrollView contentContainerStyle={styles.content}>
        
        <Card>
          <Text style={styles.sectionTitle}>PROFIL WORKSHOP BENGKEL</Text>

          <Input
            label="Nama Bengkel / Workshop *"
            value={workshopName}
            onChangeText={setWorkshopName}
          />

          <Input
            label="Alamat Bengkel *"
            value={address}
            onChangeText={setAddress}
            multiline
          />

          <Input
            label="Nomor Telepon Operasional *"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Input
            label="Email Resmi Bengkel"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Input
            label="Jam Operasional"
            value={openingHours}
            onChangeText={setOpeningHours}
          />

          <Input
            label="Tarif Pajak PPN (%)"
            value={taxPercentage}
            onChangeText={setTaxPercentage}
            keyboardType="numeric"
          />

          <Button
            title="SIMPAN PERUBAHAN PENGATURAN"
            variant="accent"
            loading={saving}
            onPress={handleSaveSettings}
            style={{ marginTop: SPACING.md }}
          />
        </Card>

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
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: SPACING.md,
  },
});
