import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMenu } from './menu-context';

export default function MenuToggle({ style }: { style?: any }) {
  const { toggle, open } = useMenu();
  const insets = useSafeAreaInsets();
  return (
    <View style={[{ paddingTop: insets.top }, style]}> 
      <Pressable onPress={toggle} style={styles.bubble}>
        <Text style={styles.icon}>{open ? '✕' : '☰'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    width: 50,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)'
  },
  icon: { color: '#FFF', fontSize: 20, fontWeight: '700' }
});
