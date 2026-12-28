import { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { AuthContext } from "../context/AuthContext";
import Logo from "../components/Logo";
import FormField from "../components/FormField";
import FingerprintButton from "../components/FingerprintButton";
import AuthSwitchLink from "../components/AuthSwitchLink";
import ScreenFooter from "../components/ScreenFooter";
import * as SecureStore from "expo-secure-store";
import { SettingsContext } from "../context/SettingsContext";

const Login = () => {
  const { signIn } = useContext(AuthContext);
  const { fingerprintOn } = useContext(SettingsContext);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const onSignIn = async () => {
    setBusy(true);

    const signInError = await signIn(email, password);
    if (signInError === null && fingerprintOn) {
      await SecureStore.setItemAsync("email", email);
      await SecureStore.setItemAsync("password", password);
    }

    setError(signInError);
    setBusy(false);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="grow px-5 pt-8">
        <Logo />
        <Text className="mt-4 mb-8 text-center text-sm text-ink-muted">
          Log in om je groep te zien
        </Text>

        <FormField
          label="E-mail"
          placeholder="naam@voorbeeld.be"
          value={email}
          onChangeText={setEmail}
          email
        />
        <FormField
          label="Wachtwoord"
          placeholder="Wachtwoord"
          value={password}
          onChangeText={setPassword}
          password
        />

        {error && <Text className="mb-4 text-center text-sm text-red-600">{error}</Text>}

        {fingerprintOn && (
          <View>
            <Text className="mb-4 text-center text-sm text-ink-subtle">of</Text>
            <FingerprintButton onPress={() => router.push("/fingerprint")} />
          </View>
        )}

        <View className="flex-1" />
        <AuthSwitchLink
          question="Nog geen account?"
          linkText="Registreren"
          onPress={() => router.push("/register")}
        />
      </ScrollView>

      <ScreenFooter title="Inloggen" onPress={onSignIn} disabled={busy} />
    </KeyboardAvoidingView>
  );
};

export default Login;
