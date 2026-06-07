import { Slot } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function TabsLayout() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <NativeTabs
      backgroundColor="transparent"
      nativeContainerStyle={{ backgroundColor: 'transparent' }}
      blurEffect={scheme === 'dark' ? 'systemUltraThinMaterialDark' : 'systemUltraThinMaterialLight'}
      shadowColor="transparent"
      indicatorColor={colors.backgroundElement}
      iconColor={{ default: 'rgba(255,255,255,0.7)', selected: colors.text }}
      tintColor={colors.text}
      labelStyle={{
        default: { color: 'rgba(255,255,255,0.75)', fontSize: 10 },
        selected: { color: colors.text, fontSize: 10, fontWeight: '700' },
      }}
      labelVisibilityMode="unlabeled"
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
          selectedColor={colors.text}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
          selectedColor={colors.text}
        />
      </NativeTabs.Trigger>

      <Slot />
    </NativeTabs>
  );
}
