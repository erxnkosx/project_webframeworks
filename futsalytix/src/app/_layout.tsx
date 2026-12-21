import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colors } from "../theme";

const RootLayout = () => {
  return (
    <>
      <StatusBar style="dark" />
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
        <Stack.Screen name="index" options={{ title: "Inloggen" }} />
        <Stack.Screen name="register" options={{ title: "Registreren" }} />
        <Stack.Screen name="fingerprint" options={{presentation: "transparentModal", animation: "fade", headerShown: false, contentStyle: { backgroundColor: "transparent" }}}/>
      </Stack>
    </>
  );
};

export default RootLayout;
