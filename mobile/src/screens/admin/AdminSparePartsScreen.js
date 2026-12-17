import { AlertTriangle, Package, Plus, Search } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { Input } from '../../components/ui/Input';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const AdminSparePartsScreen = ({ navigation }) => {
  const [spareParts, setSpareParts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Oli & Pelumas');
  const [brand, setBrand] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [stock, setStock] = useState('10');
  const [minStock, setMinStock] = useState('5');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadSpareParts();
  }, []);

  const loadSpareParts = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getSpareParts();
      setSpareParts(data);
    } catch (e) {
      console.log('Error fetching spare parts', e);
    } finally {
      setRefreshing(false);
    }
  };

  const handleAddPart = async () => {
    if (!name || !sku || !sellingPrice) {
      Alert.alert('Perhatian', 'Mohon lengkapi SKU, Nama Barang, dan Harga Jual.');
      return;
    }
    setSubmitting(true);
    try {
      await apiService.addSparePart({
        sku,
        name,
        category,
        brand: brand || 'Generic',
        purchasePrice: parseFloat(purchasePrice) || 0,
        sellingPrice: parseFloat(sellingPrice) || 0,
        stock: parseInt(stock) || 0,
        minStock: parseInt(minStock) || 5,
        warehouseLocation: 'Rak A-01',
      });
      Alert.alert('Berhasil', 'Suku cadang baru telah ditambahkan ke inventaris.');
      setModalVisible(false);
      loadSpareParts();
    } catch (e) {
      Alert.alert('Gagal', 'Terjadi kesalahan saat menambah stok.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredParts = spareParts.filter(sp =>
    sp.name.toLowerCase().includes(search.toLowerCase()) ||
    sp.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header title="Inventaris Suku Cadang" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadSpareParts} tintColor={COLORS.accent} />}
      >
        <View style={styles.topRow}>
          <Button
            title="Tambah Suku Cadang"
            variant="accent"
            size="sm"
            icon={<Plus size={14} color="#FFF" />}
            onPress={() => setModalVisible(true)}
          />
        </View>

        <Input
          placeholder="Cari SKU / Nama Suku Cadang..."
          value={search}
          onChangeText={setSearch}
          icon={<Search size={18} color={COLORS.textMuted} />}
        />

        {filteredParts.map((sp) => {
          const isLowStock = sp.stock <= sp.minStock;
          return (
            <Card key={sp.id} style={[styles.card, isLowStock && styles.cardWarning]}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.skuText}>{sp.sku}</Text>
                  <Text style={styles.partName}>{sp.name}</Text>
                </View>
                {isLowStock && (
                  <View style={styles.lowStockBadge}>
                    <AlertTriangle size={12} color={COLORS.warning} style={{ marginRight: 4 }} />
                    <Text style={styles.lowStockText}>Stok Menipis</Text>
                  </View>
                )}
              </View>

              <Text style={styles.categoryText}>{sp.category} • {sp.brand}</Text>

              <View style={styles.divider} />

              <View style={styles.stockRow}>
                <View>
                  <Text style={styles.priceLabel}>Harga Jual:</Text>
                  <Text style={styles.priceVal}>Rp {sp.sellingPrice.toLocaleString('id-ID')}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.priceLabel}>Sisa Stok:</Text>
                  <Text style={[styles.stockVal, isLowStock && { color: COLORS.warning }]}>
                    {sp.stock} unit (Min: {sp.minStock})
                  </Text>
                </View>
              </View>
            </Card>
          );
        })}

        {/* Modal Add Part */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <ScrollView style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tambah Suku Cadang Baru</Text>

              <Input label="Kode SKU *" value={sku} onChangeText={setSku} placeholder="OL-MOB1-5W40" />
              <Input label="Nama Spare Part *" value={name} onChangeText={setName} placeholder="Oli Engine Ester 4L" />
              <Input label="Merek / Brand" value={brand} onChangeText={setBrand} placeholder="Mobil 1 / Brembo" />
              <Input label="Kategori" value={category} onChangeText={setCategory} placeholder="Oli & Pelumas" />
              <Input label="Harga Beli (Modal)" value={purchasePrice} onChangeText={setPurchasePrice} keyboardType="numeric" placeholder="500000" />
              <Input label="Harga Jual *" value={sellingPrice} onChangeText={setSellingPrice} keyboardType="numeric" placeholder="750000" />
              <Input label="Jumlah Stok *" value={stock} onChangeText={setStock} keyboardType="numeric" placeholder="10" />
              <Input label="Batas Minimal Stok" value={minStock} onChangeText={setMinStock} keyboardType="numeric" placeholder="5" />

              <Button
                title="SIMPAN KE INVENTARIS"
                variant="accent"
                loading={submitting}
                onPress={handleAddPart}
                style={{ width: '100%', marginTop: SPACING.md }}
              />

              <Button
                title="Batal"
                variant="ghost"
                onPress={() => setModalVisible(false)}
                style={{ marginTop: SPACING.xs, marginBottom: SPACING.xl }}
              />
            </ScrollView>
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
  cardWarning: {
    borderColor: COLORS.warning,
    borderWidth: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  skuText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  partName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  lowStockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
  },
  lowStockText: {
    color: COLORS.warning,
    fontSize: 10,
    fontWeight: '800',
  },
  categoryText: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  stockRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
  },
  priceVal: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '800',
  },
  stockVal: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: '800',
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
