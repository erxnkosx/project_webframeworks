import * as Notifications from "expo-notifications";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useContext } from "react";
import { ActivityIndicator, View } from "react-native";
import AuthProvider, { AuthContext } from "../context/AuthContext";
import DataProvider from "../context/DataContext";
import ProfileProvider from "../context/ProfileContext";
import SettingsProvider from "../context/SettingsContext";
import "../global.css";
import { colors } from "../theme";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const RootNavigator = () => {
  const { session, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View className="flex-1 justify-center bg-surface-screen">
        <ActivityIndicator size="large" color={colors.ink} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.ink,
        headerTitleStyle: { fontWeight: "bold" },
        headerBackButtonDisplayMode: "minimal",
        contentStyle: { backgroundColor: colors.screen },
      }}
    >
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ title: "Inloggen" }} />
        <Stack.Screen name="register" options={{ title: "Registreren" }} />
        <Stack.Screen
          name="fingerprint"
          options={{
            presentation: "transparentModal",
            animation: "fade",
            headerShown: false,
            contentStyle: { backgroundColor: "transparent" },
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="matches/[id]" options={{ title: "Wedstrijddetail" }} />
        <Stack.Screen
          name="matches/new"
          options={{
            presentation: "modal",
            title: "Wedstrijd toevoegen",
            headerTransparent: false,
          }}
        />
        <Stack.Screen name="matches/teams/[id]" options={{ title: "Teams verdelen" }} />
        <Stack.Screen name="players/[id]" options={{ title: "Speler" }} />
        <Stack.Screen
          name="calender-denied"
          options={{
            presentation: "transparentModal",
            animation: "fade",
            headerShown: false,
            contentStyle: { backgroundColor: "transparent" },
          }}
        />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <ProfileProvider>
        <DataProvider>
          <SettingsProvider>
            <StatusBar style="dark" />
            <RootNavigator />
          </SettingsProvider>
        </DataProvider>
      </ProfileProvider>
    </AuthProvider>
  );
};

export default RootLayout;
