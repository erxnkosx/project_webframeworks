import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useContext } from "react";
import { ActivityIndicator, Button, View } from "react-native";
import AuthProvider, { AuthContext } from "../context/AuthContext";
import { colors } from "../theme";

const RootNavigator = () => {
  const { session, loading, signOut } = useContext(AuthContext);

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
        />{" "}
      </Stack.Protected>
      <Stack.Protected guard={session !== null}>
        <Stack.Screen
          name="index"
          options={{ title: "Wedstrijden", headerRight: () => ( <Button title="Uitloggen" color={colors.ink} onPress={signOut} />)}}
        />
      </Stack.Protected>
    </Stack>
  );
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
};

export default RootLayout;
