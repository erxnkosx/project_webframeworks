import { Text, View } from "react-native";

interface RankRowProps {
  place: number;
  name: string;
  value: number;
  percent: number;
}

const RankRow = ({ place, name, value, percent }: RankRowProps) => {
  return (
    <View className="flex-row items-center gap-3 border-b border-line py-4">
      <Text className="w-6 text-xs font-bold text-ink-muted">{place}</Text>
      <Text className="w-24 text-xs font-bold text-ink" numberOfLines={1}>
        {name}
      </Text>
      <View className="h-1.5 flex-1 rounded-full bg-surface-field">
        <View className="h-1.5 rounded-full bg-ink" style={{ width: `${percent}%` }} />
      </View>
      <Text className="w-6 text-right text-xs font-bold text-ink">{value}</Text>
    </View>
  );
};

export default RankRow;
