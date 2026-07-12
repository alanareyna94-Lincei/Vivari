import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../src/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.surface },
          headerTintColor: Colors.textHeading,
          headerTitleStyle: { fontWeight: '600', fontSize: 18, fontFamily: Typography.fontFamily },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="coach" options={{ headerTitle: 'AI Coach', headerBackTitle: 'Back' }} />
        <Stack.Screen name="journal" options={{ headerTitle: 'Journal', headerBackTitle: 'Back' }} />
        <Stack.Screen name="settings" options={{ headerTitle: 'Settings', headerBackTitle: 'Back' }} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});