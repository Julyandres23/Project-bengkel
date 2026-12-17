import { CreditCard, QrCode, ShieldCheck } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Alert, Modal, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Header } from '../../components/ui/Header';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import { apiService } from '../../services/api';

export const InvoicesScreen = ({ navigation }) => {
  const [invoices, setInvoices] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedInv, setSelectedInv] = useState(null);
  const [qrModalVisible, setQrModalVisible] = useState(false);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    setRefreshing(true);
    try {
      const data = await apiService.getInvoices();
      setInvoices(data);
    } catch (e) {
      console.log('Error fetching invoices', e);
    } finally {
      setRefreshing(false);
    }
  };

  const openQrModal = (inv) => {
    setSelectedInv(inv);
    setQrModalVisible(true);
  };

  const handleSimulatePayment = () => {
    if (selectedInv) {
      selectedInv.paymentStatus = 'PAID';
      selectedInv.paidAt = new Date().toLocaleString();
      Alert.alert('Pembayaran Berhasil!', 'Pembayaran QRIS telah terverifikasi otomatis.');
      setQrModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Tagihan & Invoices" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadInvoices} tintColor={COLORS.accent} />}
      >
        {invoices.map((inv) => (
          <Card key={inv.id} style={styles.invoiceCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.invNumber}>{inv.invoiceNumber}</Text>
                <Text style={styles.invDate}>{inv.createdAt}</Text>
              </View>
              <Badge status={inv.paymentStatus} />
            </View>

            <Text style={styles.customerName}>{inv.customerName}</Text>
            <Text style={styles.vehicleName}>{inv.vehicleName}</Text>

            <View style={styles.divider} />

            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>Subtotal Servis:</Text>
              <Text style={styles.breakdownVal}>Rp {inv.subtotal.toLocaleString('id-ID')}</Text>
            </View>
            <View style={styles.breakdownRow}>
              <Text style={styles.breakdownLabel}>PPN (11%):</Text>
              <Text style={styles.breakdownVal}>Rp {inv.taxAmount.toLocaleString('id-ID')}</Text>
            </View>
            {inv.discountAmount > 0 && (
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Diskon Poin:</Text>
                <Text style={[styles.breakdownVal, { color: COLORS.success }]}>
                  - Rp {inv.discountAmount.toLocaleString('id-ID')}
                </Text>
              </View>
            )}

            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>TOTAL BAYAR:</Text>
              <Text style={styles.grandTotalVal}>Rp {inv.grandTotal.toLocaleString('id-ID')}</Text>
            </View>

            {inv.paymentStatus === 'UNPAID' ? (
              <Button
                title="BAYAR SEKARANG (QRIS)"
                variant="accent"
                icon={<QrCode size={18} color="#FFF" />}
                onPress={() => openQrModal(inv)}
                style={{ marginTop: SPACING.md }}
              />
            ) : (
              <View style={styles.paidNotice}>
                <ShieldCheck size={16} color={COLORS.success} style={{ marginRight: 6 }} />
                <Text style={styles.paidNoticeText}>Lunas pada {inv.paidAt || '2026-08-10'}</Text>
              </View>
            )}
          </Card>
        ))}

        {/* QR Code Modal Simulator */}
        <Modal visible={qrModalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Pembayaran QRIS Garasi+</Text>
              <Text style={styles.modalSub}>Scan QR di bawah ini menggunakan GoPay, OVO, Dana, atau Mobile Banking</Text>

              <View style={styles.qrPlaceholder}>
                <QrCode size={140} color={COLORS.textPrimary} />
              </View>

              <Text style={styles.modalAmount}>
                Rp {selectedInv?.grandTotal.toLocaleString('id-ID')}
              </Text>

              <Button
                title="SIMULASI KONFIRMASI BAYAR"
                variant="success"
                onPress={handleSimulatePayment}
                style={{ width: '100%', marginTop: SPACING.lg }}
              />

              <Button
                title="Tutup"
                variant="ghost"
                onPress={() => setQrModalVisible(false)}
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
  invoiceCard: {
    marginBottom: SPACING.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  invNumber: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
  },
  invDate: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
  customerName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  vehicleName: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  breakdownLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  breakdownVal: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  grandTotalLabel: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '900',
  },
  grandTotalVal: {
    color: COLORS.accent,
    fontSize: 18,
    fontWeight: '900',
  },
  paidNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    marginTop: SPACING.md,
  },
  paidNoticeText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  modalContent: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: 'center',
    borderColor: COLORS.border,
    borderWidth: 1,
  },
  modalTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  modalSub: {
    color: COLORS.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: SPACING.lg,
  },
  qrPlaceholder: {
    backgroundColor: '#FFF',
    padding: SPACING.lg,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
  },
  modalAmount: {
    color: COLORS.accent,
    fontSize: 22,
    fontWeight: '900',
  },
});
