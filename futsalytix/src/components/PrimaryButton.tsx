import { Pressable, Text } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress?: () => void;
}

const PrimaryButton = ({ title, onPress }: PrimaryButtonProps) => {
  return (
    <Pressable
      className="h-12 items-center justify-center rounded-xl border border-ink bg-lime active:bg-lime-dark"
      onPress={onPress}
    >
      <Text className="text-base font-bold text-ink">{title}</Text>
    </Pressable>
  );
};

export default PrimaryButton;
