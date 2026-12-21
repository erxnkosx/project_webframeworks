import { Pressable, Text } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
}

const PrimaryButton = ({ title, onPress, disabled }: PrimaryButtonProps) => {
  return (
    <Pressable
      className={`h-12 items-center justify-center rounded-xl border border-ink bg-lime active:bg-lime-dark ${disabled ? "opacity-50" : ""}`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className="text-base font-bold text-ink">{title}</Text>
    </Pressable>
  );
};

export default PrimaryButton;
