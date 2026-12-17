import { Clock, Plus, Tag, Wrench } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminServicesScreen = () => {
  const [services, setServices] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState('60');
  const [categoryName, setCategoryName] = useState('Servis Berkala & Maintenance');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getServices();
      setServices(data);
    } catch (e) {
      console.log('Error fetching services', e);
    } finally {
      setRefreshing(false);
    }
  };

  const handleAddService = async () => {
    if (!name || !price) {
      Alert.alert('Perhatian', 'Isi Nama Layanan dan Tarif Harga.');
      return;
    }
    setSubmitting(true);
    try {
      await apiService.addService({
        name,
        description,
        price: parseFloat(price) || 0,
        estimatedMinutes: parseInt(estimatedMinutes) || 60,
        categoryName,
        isPopular: true,
      });
      Alert.alert('Berhasil', 'Layanan servis baru berhasil ditambahkan.');
      setModalVisible(false);
      loadServices();
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat menambah layanan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Katalog Layanan Servis" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadServices} tintColor={COLORS.accent} />}
      >
        <View style={styles.topRow}>
          <Button
            title="Tambah Paket Servis"
            variant="accent"
            size="sm"
            icon={<Plus size={14} color="#FFF" />}
            onPress={() => setModalVisible(true)}
          />
        </View>

        {services.map((srv) => (
          <Card key={srv.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.categoryBadge}>{srv.categoryName || 'Maintenance'}</Text>
              <Text style={styles.priceTag}>Rp {srv.price.toLocaleString('id-ID')}</Text>
            </View>

            <Text style={styles.serviceName}>{srv.name}</Text>
            <Text style={styles.serviceDesc}>{srv.description}</Text>

            <View style={styles.footerRow}>
              <View style={styles.estTime}>
                <Clock size={12} color={COLORS.textMuted} style={{ marginRight: 4 }} />
                <Text style={styles.estText}>Estimasi: {srv.estimatedMinutes} menit</Text>
              </View>
            </View>
          </Card>
        ))}

        {/* Modal Add Service */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tambah Layanan Servis Baru</Text>

              <Input label="Nama Paket Servis *" value={name} onChangeText={setName} placeholder="Tune Up & Carbon Clean" />
              <Input label="Kategori" value={categoryName} onChangeText={setCategoryName} placeholder="Engine Maintenance" />
              <Input label="Tarif Harga (Rp) *" value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="1500000" />
              <Input label="Estimasi Durasi (Menit)" value={estimatedMinutes} onChangeText={setEstimatedMinutes} keyboardType="numeric" placeholder="60" />
              <Input label="Deskripsi Pengerjaan" value={description} onChangeText={setDescription} placeholder="Pembersihan carbon, injector cleaner, dsb" multiline />

              <Button
                title="SIMPAN PAKET SERVIS"
                variant="accent"
                loading={submitting}
                onPress={handleAddService}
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  categoryBadge: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  priceTag: {
    color: COLORS.accent,
    fontSize: 15,
    fontWeight: '900',
  },
  serviceName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  serviceDesc: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  footerRow: {
    marginTop: SPACING.md,
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  estTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  estText: {
    color: COLORS.textSecondary,
    fontSize: 11,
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
