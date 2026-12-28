import { Pressable, Text, View } from "react-native";

interface StatCounterProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

const StatCounter = ({ label, value, onChange }: StatCounterProps) => {
  return (
    <View className="mt-1 flex-row items-center">
      <Text className="flex-1 text-xs text-ink-muted">{label}</Text>
      <Pressable
        className={`h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface ${value === 0 ? "opacity-50" : ""}`}
        onPress={() => onChange(value - 1)}
        disabled={value === 0}
      >
        <Text className="text-base font-bold text-ink">−</Text>
      </Pressable>
      <Text className="w-6 text-center text-sm font-bold text-ink">{value}</Text>
      <Pressable
        className="h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface"
        onPress={() => onChange(value + 1)}
      >
        <Text className="text-base font-bold text-ink">+</Text>
      </Pressable>
    </View>
  );
};

export default StatCounter;
