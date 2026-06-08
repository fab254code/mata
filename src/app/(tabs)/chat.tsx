import { MOCK_CHAT_THREADS } from '@/mockData';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ChatPage() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>Chat</Text>

      {MOCK_CHAT_THREADS.map((thread) => (
        <View key={thread.id} style={styles.card}>
          <View style={styles.row}>
            <View>
              <Text style={styles.name}>{thread.name}</Text>
              <Text style={styles.lastMessage}>{thread.lastMessage}</Text>
            </View>
            <View style={styles.metaColumn}>
              <Text style={styles.timestamp}>{thread.timestamp}</Text>
              {thread.unread > 0 ? (
                <View style={styles.unreadBubble}>
                  <Text style={styles.unreadText}>{thread.unread}</Text>
                </View>
              ) : null}
            </View>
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  lastMessage: {
    color: '#A1A1AA',
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 240,
  },
  metaColumn: {
    alignItems: 'flex-end',
  },
  timestamp: {
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 8,
  },
  unreadBubble: {
    backgroundColor: '#D946EF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  unreadText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
});