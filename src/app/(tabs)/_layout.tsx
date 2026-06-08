import { Slot } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

export default function TabsLayout() {
  const scheme = useColorScheme();

  return (
    <NativeTabs
      backgroundColor={scheme === 'dark' ? 'rgba(15, 23, 42, 0.86)' : 'rgba(255, 255, 255, 0.88)'}
      blurEffect={scheme === 'dark' ? 'systemChromeMaterialDark' : 'systemChromeMaterialLight'}
      shadowColor={scheme === 'dark' ? 'rgba(99, 102, 241, 0.22)' : 'rgba(79, 70, 229, 0.14)'}
      indicatorColor={scheme === 'dark' ? '#C4B5FD' : '#6366F1'}
      rippleColor={scheme === 'dark' ? 'rgba(196, 181, 253, 0.18)' : 'rgba(99, 102, 241, 0.2)'}
      iconColor={{
        default: scheme === 'dark' ? 'rgba(248, 250, 252, 0.72)' : 'rgba(31, 41, 55, 0.7)',
        selected: scheme === 'dark' ? '#E0E7FF' : '#4338CA',
      }}
      tintColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
      labelStyle={{
        default: {
          color: scheme === 'dark' ? 'rgba(248, 250, 252, 0.72)' : 'rgba(31, 41, 55, 0.72)',
          fontSize: 11,
        },
        selected: {
          color: scheme === 'dark' ? '#F8FAFC' : '#111827',
          fontSize: 12,
          fontWeight: '700',
        },
      }}
      labelVisibilityMode="labeled"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'house', selected: 'house.fill' }}
          md={{ default: 'home', selected: 'home_filled' }}
          selectedColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
        />
        <NativeTabs.Trigger.Label selectedStyle={{ color: scheme === 'dark' ? '#E0E7FF' : '#4338CA', fontWeight: '700' }}>
          Home
        </NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="cart">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'cart', selected: 'cart.fill' }}
          md={{ default: 'shopping_cart', selected: 'shopping_cart' }}
          selectedColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
        />
        <NativeTabs.Trigger.Label selectedStyle={{ color: scheme === 'dark' ? '#E0E7FF' : '#4338CA', fontWeight: '700' }}>
          Cart
        </NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="orders">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'doc.text', selected: 'doc.text.fill' }}
          md={{ default: 'receipt_long', selected: 'receipt_long' }}
          selectedColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
        />
        <NativeTabs.Trigger.Label selectedStyle={{ color: scheme === 'dark' ? '#E0E7FF' : '#4338CA', fontWeight: '700' }}>
          Orders
        </NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="social">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.2', selected: 'person.2.fill' }}
          md={{ default: 'group', selected: 'group' }}
          selectedColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
        />
        <NativeTabs.Trigger.Label selectedStyle={{ color: scheme === 'dark' ? '#E0E7FF' : '#4338CA', fontWeight: '700' }}>
          Social
        </NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="chat">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'message', selected: 'message.fill' }}
          md={{ default: 'chat_bubble_outline', selected: 'chat_bubble' }}
          selectedColor={scheme === 'dark' ? '#E0E7FF' : '#4338CA'}
        />
        <NativeTabs.Trigger.Label selectedStyle={{ color: scheme === 'dark' ? '#E0E7FF' : '#4338CA', fontWeight: '700' }}>
          Chat
        </NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <Slot />
    </NativeTabs>
  );
}
