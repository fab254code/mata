import { DarkTheme, DefaultTheme, Slot, ThemeProvider } from 'expo-router';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import FloatingMenu from '@/components/floating-menu';
import { MenuProvider } from '@/components/menu-context';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SafeAreaProvider>
        <MenuProvider>
        <StatusBar translucent backgroundColor="transparent" />
        <AnimatedSplashOverlay />
        <Slot />
        <FloatingMenu />
        </MenuProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
