import { useContext, useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import * as SecureStore from "expo-secure-store";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { AuthContext } from "../context/AuthContext";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

const Fingerprint = () => {
  const { signIn } = useContext(AuthContext);
  const [message, setMessage] = useState<string>("Wachten op vingerafdruk...");

  const authenticate = async () => {
    setMessage("Wachten op vingerafdruk...");
    try {
      const email: string | null = await SecureStore.getItemAsync("email");
      const password: string | null = await SecureStore.getItemAsync("password");
      if (email === null || password === null) {
        setMessage("Log eerst één keer in met je wachtwoord");
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Inloggen bij Futsalytix",
        cancelLabel: "Annuleren",
      });
      if (!result.success) {
        setMessage("Vingerafdruk niet herkend");
        return;
      }

      const signInError = await signIn(email, password);
      if (signInError) {
        setMessage(signInError);
      }
    } catch (error) {
      setMessage("Er ging iets mis, probeer opnieuw");
    }
  };

  useEffect(() => {
    authenticate();
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-black/60 px-7">
      <View className="w-full rounded-3xl bg-surface px-6 pt-11 pb-6">
        <Pressable
          className="absolute right-3.5 top-3.5 h-10 w-10 items-center justify-center rounded-xl bg-surface-field"
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="close" size={20} color={colors.ink} />
        </Pressable>

        <View className="mb-8 h-[88px] w-[88px] items-center justify-center self-center rounded-full border border-ink bg-surface-field">
          <MaterialCommunityIcons name="fingerprint" size={44} color={colors.ink} />
        </View>

        <Text className="mb-4 text-center text-lg font-semibold text-ink">
          Inloggen met vingerafdruk
        </Text>
        <Text className="mb-6 text-center text-xs text-ink-muted">
          Raak de vingerafdruksensor aan om in te loggen.
        </Text>

        <View className="mb-5 h-[42px] flex-row items-center justify-center gap-2 rounded-xl bg-surface-field">
          <View className="h-2 w-2 rounded-full border-2 border-ink" />
          <Text className="text-[10px] font-semibold text-ink-muted">{message}</Text>
        </View>

        <View className="mb-3">
          <PrimaryButton title="Opnieuw proberen" onPress={authenticate} />
        </View>
        <Pressable
          className="h-11 items-center justify-center rounded-2xl border border-line bg-surface"
          onPress={() => router.back()}
        >
          <Text className="text-sm font-bold text-ink">Annuleren</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Fingerprint;
