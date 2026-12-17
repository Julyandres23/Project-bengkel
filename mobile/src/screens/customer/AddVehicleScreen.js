import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AddVehicleScreen = ({ navigation }) => {
  const [type, setType] = useState('CAR');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [year, setYear] = useState('2023');
  const [transmission, setTransmission] = useState('AUTOMATIC');
  const [fuelType, setFuelType] = useState('PETROL');
  const [mileage, setMileage] = useState('15000');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!brand || !model || !plateNumber) {
      Alert.alert('Perhatian', 'Mohon isi Merk, Model, dan Plat Nomor kendaraan.');
      return;
    }
    setSubmitting(true);
    try {
      await apiService.addVehicle({
        type,
        brand,
        model,
        plateNumber,
        year: parseInt(year) || 2023,
        transmission,
        fuelType,
        mileage: parseInt(mileage) || 0,
        photo: type === 'CAR'
          ? 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=500&q=80'
          : 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=500&q=80',
      });
      Alert.alert('Berhasil!', 'Kendaraan baru berhasil ditambahkan ke garasi Anda.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat menambah kendaraan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Tambah Kendaraan Baru" showBack onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.sectionLabel}>Jenis Kendaraan:</Text>
        <View style={styles.typeRow}>
          {['CAR', 'MOTORCYCLE'].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setType(t)}
              style={[styles.typeOption, type === t && styles.typeOptionActive]}
            >
              <Text style={[styles.typeText, type === t && styles.typeTextActive]}>
                {t === 'CAR' ? 'Mobil' : 'Sepeda Motor'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Plat Nomor Kendaraan *"
          value={plateNumber}
          onChangeText={setPlateNumber}
          placeholder="contoh: B 1234 GRS"
        />

        <Input
          label="Merk / Merek *"
          value={brand}
          onChangeText={setBrand}
          placeholder="contoh: Porsche, BMW, Honda"
        />

        <Input
          label="Model / Seri *"
          value={model}
          onChangeText={setModel}
          placeholder="contoh: 911 GT3, M4, Civic Turbo"
        />

        <Input
          label="Tahun Pembuatan"
          value={year}
          onChangeText={setYear}
          keyboardType="numeric"
          placeholder="2023"
        />

        <Text style={styles.sectionLabel}>Transmisi:</Text>
        <View style={styles.typeRow}>
          {['AUTOMATIC', 'MANUAL'].map((tr) => (
            <TouchableOpacity
              key={tr}
              onPress={() => setTransmission(tr)}
              style={[styles.typeOption, transmission === tr && styles.typeOptionActive]}
            >
              <Text style={[styles.typeText, transmission === tr && styles.typeTextActive]}>{tr}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Input
          label="Kilometer (Odometer)"
          value={mileage}
          onChangeText={setMileage}
          keyboardType="numeric"
          placeholder="15000"
        />

        <Button
          title="SIMPAN KENDARAAN"
          variant="accent"
          loading={submitting}
          onPress={handleSubmit}
          style={{ marginTop: SPACING.lg }}
        />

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
  sectionLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  typeRow: {
    flexDirection: 'row',
    marginBottom: SPACING.lg,
  },
  typeOption: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.cardSecondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    marginRight: SPACING.xs,
  },
  typeOptionActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  typeText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  typeTextActive: {
    color: '#FFF',
  },
});
