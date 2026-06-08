import { MOCK_SOCIAL_POSTS } from '@/mockData';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SocialPage() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>Social</Text>

      {MOCK_SOCIAL_POSTS.map((post) => (
        <View key={post.id} style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.author}>{post.author}</Text>
            <Text style={styles.handle}>{post.handle}</Text>
          </View>
          <Text style={styles.content}>{post.content}</Text>
          <View style={styles.statsRow}>
            <Text style={styles.stats}>{post.likes} likes</Text>
            <Text style={styles.stats}>{post.comments} comments</Text>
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
  header: {
    marginBottom: 10,
  },
  author: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  handle: {
    color: '#AAA',
    marginTop: 2,
  },
  content: {
    color: '#E5E7EB',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stats: {
    color: '#9CA3AF',
    fontSize: 13,
  },
});