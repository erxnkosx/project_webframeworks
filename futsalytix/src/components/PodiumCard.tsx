import { Text, View } from "react-native";

interface PodiumCardProps {
  place: number;
  name: string;
  value: number;
  label: string;
}

const PodiumCard = ({ place, name, value, label }: PodiumCardProps) => {
  const isFirst = place === 1;
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <View
      className={`flex-1 items-center gap-1 rounded-2xl border-2 px-2 ${isFirst ? "border-ink bg-lime py-6" : "border-line bg-surface py-4"}`}
    >
      <View
        className={`h-10 w-10 items-center justify-center rounded-full ${isFirst ? "bg-surface" : "bg-surface-field"}`}
      >
        <Text className="text-sm font-bold text-ink">{initials}</Text>
      </View>
      <Text className="text-xs font-semibold text-ink" numberOfLines={1}>
        {name}
      </Text>
      <Text className={`font-bold text-ink ${isFirst ? "text-4xl" : "text-2xl"}`}>{value}</Text>
      <Text className={`text-xs ${isFirst ? "text-ink" : "text-ink-muted"}`}>
        #{place} · {label}
      </Text>
    </View>
  );
};

export default PodiumCard;
