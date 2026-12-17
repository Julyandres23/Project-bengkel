import { Building2, Mail, Phone, Plus, User } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminSuppliersScreen = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getSuppliers();
      setSuppliers(data);
    } catch (e) {
      console.log('Error fetching suppliers', e);
    } finally {
      setRefreshing(false);
    }
  };

  const handleAddSupplier = async () => {
    if (!companyName || !phone) {
      Alert.alert('Perhatian', 'Isi Nama Perusahaan dan Nomor Telepon.');
      return;
    }
    setSubmitting(true);
    try {
      await apiService.addSupplier({ companyName, contactPerson, email, phone, address });
      Alert.alert('Berhasil', 'Supplier baru berhasil ditambahkan.');
      setModalVisible(false);
      loadSuppliers();
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Pemasok & Supplier" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadSuppliers} tintColor={COLORS.accent} />}
      >
        <View style={styles.topRow}>
          <Button
            title="Tambah Supplier"
            variant="accent"
            size="sm"
            icon={<Plus size={14} color="#FFF" />}
            onPress={() => setModalVisible(true)}
          />
        </View>

        {suppliers.map((sup) => (
          <Card key={sup.id} style={styles.card}>
            <View style={styles.headerRow}>
              <Building2 size={20} color={COLORS.accent} style={{ marginRight: SPACING.sm }} />
              <Text style={styles.companyName}>{sup.companyName}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <User size={14} color={COLORS.textMuted} style={{ marginRight: 6 }} />
              <Text style={styles.infoText}>CP: {sup.contactPerson}</Text>
            </View>

            <View style={styles.infoRow}>
              <Phone size={14} color={COLORS.textMuted} style={{ marginRight: 6 }} />
              <Text style={styles.infoText}>{sup.phone}</Text>
            </View>

            <View style={styles.infoRow}>
              <Mail size={14} color={COLORS.textMuted} style={{ marginRight: 6 }} />
              <Text style={styles.infoText}>{sup.email}</Text>
            </View>

            {sup.address && <Text style={styles.addressText}>Lokasi: {sup.address}</Text>}
          </Card>
        ))}

        {/* Modal Add Supplier */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tambah Distributor / Supplier</Text>

              <Input label="Nama Perusahaan / Distributor *" value={companyName} onChangeText={setCompanyName} placeholder="PT Mobil Oil Indonesia" />
              <Input label="Nama Kontak (CP)" value={contactPerson} onChangeText={setContactPerson} placeholder="Bambang S" />
              <Input label="Nomor Telepon *" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="021-5551234" />
              <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" placeholder="sales@mobiloil.co.id" />
              <Input label="Alamat Kantor / Gudang" value={address} onChangeText={setAddress} placeholder="Jl. Raya Industri Pulogadung" multiline />

              <Button
                title="SIMPAN SUPPLIER"
                variant="accent"
                loading={submitting}
                onPress={handleAddSupplier}
                style={{ width: '100%', marginTop: SPACING.md }}
              />

              <Button
                title="Batal"
                variant="ghost"
                onPress={() => setModalVisible(false)}
                style={{ marginTop: SPACING.xs }}
              />
            </View>
          </View>
        </Modal>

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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: SPACING.md,
  },
  card: {
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderColor: COLORS.border,
    borderWidth: 1,
  },
  modalTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: SPACING.md,
  },
});
