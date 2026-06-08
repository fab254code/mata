import { StyleSheet, Text, View } from 'react-native';

export default function CustomerCarePage() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Care</Text>
      <Text style={styles.subtitle}>Placeholder screen for help, support, and FAQs.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0b0a15',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#d1d5db',
    textAlign: 'center',
  },
});
