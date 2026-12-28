import { Text, View } from "react-native";

interface StatBoxProps {
  label: string;
  value: number;
  lime?: boolean;
}

const StatBox = ({ label, value, lime }: StatBoxProps) => {
  return (
    <View
      className={`flex-1 items-center rounded-2xl border-2 py-4 ${lime ? "border-ink bg-lime" : "border-line bg-surface"}`}
    >
      <Text className="text-3xl font-bold text-ink">{value}</Text>
      <Text className={`mt-1 text-xs ${lime ? "text-ink" : "text-ink-muted"}`}>{label}</Text>
    </View>
  );
};

export default StatBox;
