import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import Logo from "../components/Logo";
import FormField from "../components/FormField";
import FingerprintButton from "../components/FingerprintButton";
import AuthSwitchLink from "../components/AuthSwitchLink";
import ScreenFooter from "../components/ScreenFooter";

const Login = () => {
  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="grow px-5 pt-8">
        <Logo />
        <Text className="mt-4 mb-8 text-center text-sm text-ink-muted">Log in om je groep te zien</Text>

        <FormField label="E-mail" placeholder="naam@voorbeeld.be"/>
        <FormField label="Wachtwoord" placeholder="Wachtwoord" password />

        <Text className="mb-4 text-center text-sm text-ink-subtle">of</Text>
        <FingerprintButton onPress={() => router.push("/fingerprint")} />

        <View className="flex-1" />
        <AuthSwitchLink question="Nog geen account?" linkText="Registreren" onPress={() => router.push("/register")} />
      </ScrollView>

      <ScreenFooter title="Inloggen" />
    </KeyboardAvoidingView>
  );
};

export default Login;
