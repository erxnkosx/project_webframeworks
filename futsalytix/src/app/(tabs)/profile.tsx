import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as LocalAuthentication from "expo-local-authentication";
import * as Notifications from "expo-notifications";
import { useFocusEffect } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useCallback, useContext, useState } from "react";
import { ActivityIndicator, Alert, Linking, Pressable, Switch, Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";
import { AuthContext } from "../../context/AuthContext";
import { ProfileContext } from "../../context/ProfileContext";
import { SettingsContext } from "../../context/SettingsContext";
import { colors } from "../../theme";

const Profile = () => {
  const { signOut } = useContext(AuthContext);
  const { profile, group, loading } = useContext(ProfileContext);
  const {
    reminderOn,
    reminderTime,
    fingerprintOn,
    loading: settingsLoading,
    setReminderOn,
    setReminderTime,
    setFingerprintOn,
  } = useContext(SettingsContext);
  const [notificationsAllowed, setNotificationsAllowed] = useState<boolean>(true);

  useFocusEffect(
    useCallback(() => {
      const checkPermission = async () => {
        const permission = await Notifications.getPermissionsAsync();
        setNotificationsAllowed(permission.status === "granted");
      };
      checkPermission();
    }, []),
  );

  const onFingerprintChange = async (value: boolean) => {
    if (value) {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        Alert.alert("Niet beschikbaar", "Je toestel heeft geen vingerafdruk ingesteld.");
        return;
      }

      setFingerprintOn(true);
      Alert.alert("Vingerafdruk aan", "Dit wordt actief na je volgende login met wachtwoord.");
    } else {
      setFingerprintOn(false);
      await SecureStore.deleteItemAsync("email");
      await SecureStore.deleteItemAsync("password");
    }
  };
  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Profiel" />
      {loading || settingsLoading ? (
        <View className="flex-1 justify-center">
          <ActivityIndicator size="large" color={colors.ink} />
        </View>
      ) : (
        <View className="gap-4 px-5 pt-7">
          <View className="flex-row items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-surface-field">
              <Text className="text-base font-semibold text-ink">{profile?.name[0]}</Text>
            </View>
            <View className="flex-1 gap-0.5">
              <Text className="text-sm font-semibold text-ink">{profile?.name}</Text>
              <Text className="text-xs text-ink-muted">
                {profile?.role === "admin" ? "Admin · " : "Speler · "}
                {group?.name}
              </Text>
            </View>
          </View>

          {!notificationsAllowed && (
            <View className="flex-row gap-3 rounded-2xl border border-ink/50 bg-lime/30 p-4">
              <MaterialCommunityIcons name="bell-off-outline" size={22} color={colors.ink} />
              <View className="flex-1 gap-1">
                <Text className="text-sm font-bold text-ink">Meldingen staan uit</Text>
                <Text className="text-xs text-ink-muted">
                  Je krijgt geen herinnering voor de match. Zet meldingen aan in de instellingen van
                  je telefoon.
                </Text>
                <Pressable onPress={() => Linking.openSettings()}>
                  <Text className="text-xs font-bold text-ink">Naar instellingen →</Text>
                </Pressable>
              </View>
            </View>
          )}

          <View
            className={`rounded-2xl border border-line bg-surface p-4 ${notificationsAllowed ? "" : "opacity-40"}`}
          >
            <View className="flex-row items-center justify-between border-b border-line pb-3">
              <View className="flex-1 gap-1">
                <Text className="text-sm font-semibold text-ink">Herinnering</Text>
                <Text className="text-xs text-ink-muted">Ontvang een melding</Text>
              </View>
              <Switch
                value={reminderOn && notificationsAllowed}
                onValueChange={setReminderOn}
                disabled={!notificationsAllowed}
              />
            </View>
            <Text className="pb-2 pt-3.5 text-xs font-bold text-ink-muted">
              Moment van herinnering
            </Text>
            <View className="flex-row rounded-xl bg-surface-field p-1">
              <Pressable
                className={`h-10 flex-1 items-center justify-center rounded-xl ${reminderTime === "evening" ? "bg-ink" : ""}`}
                onPress={() => setReminderTime("evening")}
                disabled={!notificationsAllowed}
              >
                <Text
                  className={`text-xs font-bold ${reminderTime === "evening" ? "text-surface" : "text-ink-muted"}`}
                >
                  Avond ervoor
                </Text>
              </Pressable>
              <Pressable
                className={`h-10 flex-1 items-center justify-center rounded-xl ${reminderTime === "3hours" ? "bg-ink" : ""}`}
                onPress={() => setReminderTime("3hours")}
                disabled={!notificationsAllowed}
              >
                <Text
                  className={`text-xs font-bold ${reminderTime === "3hours" ? "text-surface" : "text-ink-muted"}`}
                >
                  3 uur vooraf
                </Text>
              </Pressable>
            </View>
          </View>

          <View className="rounded-2xl border border-line bg-surface px-4 py-1">
            <View className="flex-row items-center gap-2.5 py-2">
              <View className="flex-1">
                <Text className="text-sm font-semibold text-ink">{group?.name}</Text>
                <Text className="text-xs text-ink-muted">Groepscode {group?.code}</Text>
              </View>
              {profile?.role === "admin" && (
                <View className="rounded-xl bg-lime px-2.5 py-1">
                  <Text className="text-xs font-bold text-ink">Admin</Text>
                </View>
              )}
            </View>
            <View className="flex-row items-center justify-between border-t border-line py-2">
              <Text className="text-sm font-semibold text-ink">Inloggen met vingerafdruk</Text>
              <Switch value={fingerprintOn} onValueChange={onFingerprintChange} />
            </View>
            <Pressable className="h-11 justify-center border-t border-line" onPress={signOut}>
              <Text className="text-sm font-semibold text-ink">Uitloggen</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
};

export default Profile;
