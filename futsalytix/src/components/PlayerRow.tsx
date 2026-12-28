import { Text, View } from "react-native";

interface PlayerRowProps {
  name: string;
  played: number;
  goals: number;
  assists: number;
}

const PlayerRow = ({ name, played, goals, assists }: PlayerRowProps) => {
  return (
    <View className="flex-row items-center gap-3 border-b border-line py-3.5">
      <View className="h-11 w-11 items-center justify-center rounded-full bg-surface-field">
        <Text className="text-base font-semibold text-ink-muted">{name[0]}</Text>
      </View>
      <View className="flex-1 gap-1">
        <Text className="text-sm font-bold text-ink">{name}</Text>
        <Text className="text-xs text-ink-muted">
          {played} gespeeld · {goals} goals · {assists} assists
        </Text>
      </View>
      <Text className="px-1 text-2xl text-ink">›</Text>
    </View>
  );
};

export default PlayerRow;
