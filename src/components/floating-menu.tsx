import { useRouter } from 'expo-router';
import { Headphones, MessageSquare, Settings as SettingsIcon, ShoppingBag, User } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMenuSafe } from './menu-context';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const PANEL_WIDTH = Math.min(360, Math.round(WINDOW_WIDTH * 0.78));

export default function FloatingMenu() {
  const insets = useSafeAreaInsets();
  const safeTop = (insets && typeof insets.top === 'number') ? insets.top : 0;
  const safeBottom = (insets && typeof insets.bottom === 'number') ? insets.bottom : 0;
  const menuCtx = useMenuSafe();
  const [localOpen, setLocalOpen] = useState(false);
  const open = menuCtx ? menuCtx.open : localOpen;
  const setOpen = menuCtx ? menuCtx.setOpen : setLocalOpen;
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    console.log('FloatingMenu mounted, insets:', insets, 'menuCtx?', Boolean(menuCtx));
  }, []);

  useEffect(() => {
    Animated.timing(anim, {
      toValue: open ? 1 : 0,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [open, anim]);

  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [PANEL_WIDTH + 28, 0] });
  const overlayOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.36] });
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '45deg'] });

  const router = useRouter();

  const items = [
    { key: 'account', label: 'Account', subtitle: 'Profile & preferences', Icon: User, route: '/account' },
    { key: 'orders', label: 'Orders', subtitle: 'Your purchases', Icon: ShoppingBag, route: '/orders' },
    { key: 'chats', label: 'Chats', subtitle: 'Messages & support', Icon: MessageSquare, route: '/chats' },
    { key: 'customer_care', label: 'Customer Care', subtitle: 'Help & contact', Icon: Headphones, route: '/customer-care' },
    { key: 'settings', label: 'Settings', subtitle: 'Preferences', Icon: SettingsIcon, route: '/settings' },
  ];

  function onPressItem(route?: string, key?: string) {
    if (route) {
      try {
        // Cast to any to avoid strict route typing in this lightweight menu
        router.push(route as any);
      } catch (e) {
        console.log('router push failed', e);
      }
    } else if (key) {
      console.log('menu item:', key);
    }
    setOpen(false);
  }

  return (
    <>
      <TouchableWithoutFeedback onPress={() => setOpen(false)}>
        <Animated.View
          pointerEvents={open ? 'auto' : 'none'}
          style={[styles.backdrop, { opacity: overlayOpacity }]} />
      </TouchableWithoutFeedback>

      <Animated.View
        accessibilityViewIsModal={open}
        style={[
          styles.panelWrap,
          {
            transform: [{ translateX }, { scale }],
            right: 16,
            top: safeTop + 72,
          },
        ]}
      >
        <View style={styles.panel}>
          <View style={styles.headerRow}>
            <View style={styles.titleWrap}>
              <Text style={styles.title}>Menu</Text>
              <Text style={styles.subtitle}>Quick access</Text>
            </View>
            <View style={styles.dot} />
          </View>

          {items.map((it) => {
            const Icon = it.Icon;
            return (
              <TouchableOpacity key={it.key} onPress={() => onPressItem(it.route, it.key)} style={styles.item} activeOpacity={0.7}>
                <View style={styles.itemIconWrap}>
                  <Icon size={18} color="#e76f51" />
                </View>
                <View style={styles.itemTextWrap}>
                  <Text style={styles.itemLabel}>{it.label}</Text>
                  <Text style={styles.itemSub}>{it.subtitle}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <View style={styles.footerRow}>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => { console.log('log out'); setOpen(false); }}>
              <Text style={styles.secondaryText}>Log out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tertiaryButton} onPress={() => { console.log('help'); setOpen(false); }}>
              <Text style={styles.tertiaryText}>Help</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      <Animated.View style={[styles.fabWrap, { right: 16, bottom: 16 + safeBottom, transform: [{ rotate }] }]}> 
        <TouchableOpacity accessibilityLabel="Open menu" activeOpacity={0.85} onPress={() => setOpen((s) => !s)} style={styles.fab}>
          <Text style={styles.fabIcon}>{open ? '✕' : '☰'}</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#000',
    zIndex: 50,
  },
  panelWrap: {
    position: 'absolute',
    width: PANEL_WIDTH,
    zIndex: 60,
  },
  panel: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleWrap: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 12, color: '#666', marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 8, backgroundColor: '#f4a261' },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  itemIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#fff5f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 4,
  },
  itemIcon: { fontSize: 20 },
  itemTextWrap: { flex: 1 },
  itemLabel: { fontSize: 15, fontWeight: '600', color: '#111' },
  itemSub: { fontSize: 12, color: '#666', marginTop: 2 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  secondaryButton: { paddingVertical: 8, paddingHorizontal: 12 },
  secondaryText: { color: '#e76f51', fontWeight: '600' },
  tertiaryButton: { paddingVertical: 8, paddingHorizontal: 12 },
  tertiaryText: { color: '#666' },
  fabWrap: {
    position: 'absolute',
    zIndex: 80,
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 999,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 10,
  },
  fabIcon: { color: '#fff', fontSize: 22, fontWeight: '700' },
});
