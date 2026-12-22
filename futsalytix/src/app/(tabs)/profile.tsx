import { useContext } from "react";
import { ActivityIndicator, Pressable, Switch, Text, View } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import { ProfileContext } from "../../context/ProfileContext";
import { SettingsContext } from "../../context/SettingsContext";
import ScreenHeader from "../../components/ScreenHeader";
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

          <View className="rounded-2xl border border-line bg-surface p-4">
            <View className="flex-row items-center justify-between border-b border-line pb-3">
              <View className="flex-1 gap-1">
                <Text className="text-sm font-semibold text-ink">Herinnering</Text>
                <Text className="text-xs text-ink-muted">Ontvang een melding</Text>
              </View>
              <Switch value={reminderOn} onValueChange={setReminderOn} />
            </View>
            <Text className="pb-2 pt-3.5 text-xs font-bold text-ink-muted">Moment van herinnering</Text>
            <View className="flex-row rounded-xl bg-surface-field p-1">
              <Pressable
                className={`h-10 flex-1 items-center justify-center rounded-xl ${reminderTime === "evening" ? "bg-ink" : ""}`}
                onPress={() => setReminderTime("evening")}
              >
                <Text className={`text-xs font-bold ${reminderTime === "evening" ? "text-surface" : "text-ink-muted"}`}>Avond ervoor</Text>
              </Pressable>
              <Pressable
                className={`h-10 flex-1 items-center justify-center rounded-xl ${reminderTime === "3hours" ? "bg-ink" : ""}`}
                onPress={() => setReminderTime("3hours")}
              >
                <Text className={`text-xs font-bold ${reminderTime === "3hours" ? "text-surface" : "text-ink-muted"}`}>3 uur vooraf</Text>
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
              <Switch value={fingerprintOn} onValueChange={setFingerprintOn} />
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