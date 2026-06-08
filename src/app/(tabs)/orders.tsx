import { MOCK_ORDERS } from '@/mockData';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function OrdersPage() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>Orders</Text>

      {MOCK_ORDERS.map((order) => (
        <View key={order.id} style={styles.card}>
          <View style={styles.orderHeader}>
            <Text style={styles.orderTitle}>Order {order.id}</Text>
            <Text style={[styles.status, order.status === 'Delivered' ? styles.delivered : order.status === 'Pending' ? styles.pending : styles.processing]}>
              {order.status}
            </Text>
          </View>
          <Text style={styles.orderSubtitle}>Placed on {order.date}</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>{order.itemCount} items</Text>
            <Text style={styles.summaryPrice}>${order.total.toFixed(2)}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0A15',
    paddingHorizontal: 20,
  },
  pageTitle: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#111',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  orderSubtitle: {
    color: '#AAA',
    marginBottom: 12,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  delivered: {
    color: '#0F9D58',
    backgroundColor: 'rgba(15,157,88,0.12)',
  },
  pending: {
    color: '#F59E0B',
    backgroundColor: 'rgba(245,158,11,0.12)',
  },
  processing: {
    color: '#2563EB',
    backgroundColor: 'rgba(37,99,235,0.12)',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryText: {
    color: '#AAA',
  },
  summaryPrice: {
    color: '#D946EF',
    fontWeight: '700',
  },
});