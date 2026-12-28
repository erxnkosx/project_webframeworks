import { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { AuthContext } from "../context/AuthContext";
import FormField from "../components/FormField";
import AuthSwitchLink from "../components/AuthSwitchLink";
import ScreenFooter from "../components/ScreenFooter";
import Logo from "../components/Logo";

const Register = () => {
  const { signUp } = useContext(AuthContext);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [groupCode, setGroupCode] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [bussy, setBussy] = useState<boolean>(false);

  const onSignUp = async () => {
    setBussy(true);
    setError(await signUp(name, email, password, groupCode));
    setBussy(false);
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
          Maak je account aan en sluit aan bij je groep.
        </Text>

        <FormField
          label="Naam"
          placeholder="Voornaam en achternaam"
          value={name}
          onChangeText={setName}
        />
        <FormField
          label="E-mail"
          placeholder="naam@voorbeeld.be"
          value={email}
          onChangeText={setEmail}
          email
        />
        <FormField
          label="Wachtwoord"
          placeholder="Minstens 8 tekens"
          value={password}
          onChangeText={setPassword}
          password
        />
        <FormField
          label="Groepscode"
          placeholder="Bijv. ZAAL-4821"
          helperText="Je krijgt de groepscode van de admin van je groep."
          value={groupCode}
          onChangeText={setGroupCode}
        />

        <View className="flex-row gap-3 rounded-lg bg-surface-field p-4">
          <Text className="text-sm font-bold text-ink">i</Text>
          <Text className="flex-1 text-sm leading-5 text-ink">
            "Na het registreren sta je meteen in de selectie van je groep."
          </Text>
        </View>

        {error && <Text className="mt-4 text-center text-sm text-red-600">{error}</Text>}

        <View className="flex-1" />
        <AuthSwitchLink
          question="Al een account?"
          linkText="Inloggen"
          onPress={() => router.back()}
        />
      </ScrollView>

      <ScreenFooter title="Account aanmaken" onPress={onSignUp} disabled={bussy} />
    </KeyboardAvoidingView>
  );
};

export default Register;
