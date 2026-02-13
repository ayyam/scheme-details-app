import { Stack } from 'expo-router';
import '@/locales/i18n';
import '../global.css';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="scheme-details" />
    </Stack>
  );
}
