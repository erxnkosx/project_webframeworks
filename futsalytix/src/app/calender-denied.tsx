import { Linking, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

const CalenderDenied = () => {
  return (
    <View className="flex-1 items-center justify-center bg-black/60 px-7">
      <View className="w-full rounded-3xl bg-surface px-6 pt-11 pb-6">
        <Pressable
          className="absolute right-3.5 top-3.5 h-10 w-10 items-center justify-center rounded-xl bg-surface-field"
          onPress={() => router.back()}
        >
          <MaterialCommunityIcons name="close" size={20} color={colors.ink} />
        </Pressable>

        <View className="mb-5 h-[76px] w-[76px] items-center justify-center self-center rounded-full border border-ink bg-lime/30">
          <MaterialCommunityIcons name="calendar-remove-outline" size={32} color={colors.ink} />
        </View>

        <Text className="mb-3 text-center text-lg font-semibold text-ink">
          Geen toegang tot je agenda
        </Text>
        <Text className="mb-6 text-center text-xs text-ink-muted">
          {" "}
          Futsalytix kan de match niet in je agenda zetten. Geef toegang via de instellingen van je
          telefoon. De match blijft gewoon in de app staan.
        </Text>

        <PrimaryButton title="Naar instellingen" onPress={() => Linking.openSettings()} />
        <Pressable
          className="mt-3 h-12 items-center justify-center rounded-xl border border-line bg-surface"
          onPress={() => router.back()}
        >
          <Text className="text-base font-bold text-ink">Niet nu</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default CalenderDenied;
