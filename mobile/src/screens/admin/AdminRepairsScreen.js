import { CheckSquare, Plus, Wrench } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { Timeline } from '../../components/ui/Timeline';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminRepairsScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedBk, setSelectedBk] = useState(null);
  const [stepModalVisible, setStepModalVisible] = useState(false);

  const [stepTitle, setStepTitle] = useState('');
  const [stepDesc, setStepDesc] = useState('');
  const [completedBy, setCompletedBy] = useState('Mekanik Hendra');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getBookings();
      setBookings(data);
    } catch (e) {
      console.log('Error fetching repairs', e);
    } finally {
      setRefreshing(false);
    }
  };

  const openAddStepModal = (bk) => {
    setSelectedBk(bk);
    setStepTitle('');
    setStepDesc('');
    setStepModalVisible(true);
  };

  const handleAddStep = () => {
    if (!stepTitle) {
      Alert.alert('Perhatian', 'Isi judul langkah progress pengerjaan.');
      return;
    }
    if (selectedBk) {
      const newStep = {
        id: 'p-' + Date.now(),
        stage: selectedBk.status,
        title: stepTitle,
        description: stepDesc,
        timestamp: new Date().toLocaleString(),
        completedBy: completedBy,
      };
      selectedBk.progressSteps = selectedBk.progressSteps || [];
      selectedBk.progressSteps.push(newStep);
      Alert.alert('Berhasil', 'Langkah progress baru berhasil dicatat.');
      setStepModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Pit Stop Repairs & Inspection" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor={COLORS.accent} />}
      >
        {bookings.map((bk) => (
          <Card key={bk.id} style={styles.card}>
            <View style={styles.headerRow}>
              <Text style={styles.bookingNo}>{bk.bookingNumber}</Text>
              <Badge status={bk.status} />
            </View>

            <Text style={styles.vehicleName}>{bk.vehicleName}</Text>
            <Text style={styles.mechanicVal}>{bk.bayNumber || 'Pit Stop #01'} • {bk.mechanicName || 'Tim Mekanik'}</Text>

            <View style={styles.divider} />

            <Text style={styles.timelineHeader}>TIMELINE HARI INI:</Text>
            <Timeline steps={bk.progressSteps || []} />

            <Button
              title="TAMBAH PROSES / INSPEKSI"
              variant="outline"
              size="sm"
              icon={<Plus size={14} color={COLORS.textPrimary} />}
              onPress={() => openAddStepModal(bk)}
              style={{ marginTop: SPACING.md }}
            />
          </Card>
        ))}

        {/* Modal Add Step */}
        <Modal visible={stepModalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tambah Progress Timeline</Text>
              <Text style={styles.modalSub}>{selectedBk?.bookingNumber} - {selectedBk?.vehicleName}</Text>

              <Input
                label="Judul Langkah Progress *"
                value={stepTitle}
                onChangeText={setStepTitle}
                placeholder="contoh: Flushing Oli Mesin Selesai"
              />

              <Input
                label="Deskripsi Detail Catatan Teknisi"
                value={stepDesc}
                onChangeText={setStepDesc}
                placeholder="misal: Oli lama terkuras 4.2L, filter baru terpasang presisi"
                multiline
              />

              <Input
                label="Oleh Teknisi / Mekanik"
                value={completedBy}
                onChangeText={setCompletedBy}
                placeholder="Mekanik Hendra"
              />

              <Button
                title="SIMPAN PROGRESS BARU"
                variant="accent"
                onPress={handleAddStep}
                style={{ width: '100%', marginTop: SPACING.md }}
              />

              <Button
                title="Batal"
                variant="ghost"
                onPress={() => setStepModalVisible(false)}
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
  card: {
    marginBottom: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  bookingNo: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  vehicleName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  mechanicVal: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  timelineHeader: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: SPACING.xs,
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
  },
  modalSub: {
    color: COLORS.accent,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: SPACING.md,
  },
});
