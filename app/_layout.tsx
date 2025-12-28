import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import mobileAds from 'react-native-google-mobile-ads';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AdFrequencyProvider } from '../context/AdFrequencyContext';
import { HabitProvider } from '../context/HabitContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { requestNotificationPermissions } from '../utils/NotificationUtils';

let Notifications: any;
try {
  Notifications = require('expo-notifications');
} catch (e) {
  console.warn('Notifications not available');
}

function NotificationHandler() {
  const router = useRouter();

  useEffect(() => {
    if (!Notifications) return;

    // Handle notification tap when app is opened from killed state
    Notifications.getLastNotificationResponseAsync().then((response: any) => {
      if (response) {
        const habitId = response.notification.request.content.data?.habitId;
        if (habitId) {
          console.log('App opened from notification, navigating to habit:', habitId);
          // Delay to ensure navigation is ready
          setTimeout(() => {
            router.push(`/(details)/${habitId}`);
          }, 500);
        }
      }
    });

    // Handle notification tap when app is in foreground or background
    const subscription = Notifications.addNotificationResponseReceivedListener((response: any) => {
      const habitId = response.notification.request.content.data?.habitId;
      if (habitId) {
        console.log('Navigating to habit:', habitId);
        router.push(`/(details)/${habitId}`);
      }
    });

    return () => subscription.remove();
  }, [router]);

  return null;
}

function ThemedStatusBar() {
  const { theme } = useTheme();
  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
}

function RootContent() {
  return (
    <>
      <ThemedStatusBar />
      <AdFrequencyProvider>
        <HabitProvider>
          <NotificationHandler />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="home" />
            <Stack.Screen name="my-habits" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="(details)/[id]" options={{ presentation: 'card' }} />
          </Stack>
        </HabitProvider>
      </AdFrequencyProvider>
    </>
  );
}

export default function RootLayout() {
  useEffect(() => {
    // Initialize AdMob
    mobileAds()
      .initialize()
      .then((adapterStatuses: any) => {
        console.log('AdMob initialized', adapterStatuses);
      })
      .catch((error: any) => {
        console.error('AdMob initialization error', error);
      });

    requestNotificationPermissions();
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
