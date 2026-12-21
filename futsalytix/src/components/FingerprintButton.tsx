import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";
import { colors } from "../theme";

interface FingerprintButtonProps {
  onPress?: () => void;
}

const FingerprintButton = ({ onPress }: FingerprintButtonProps) => {
  return (
    <Pressable
      className="h-12 flex-row items-center justify-center gap-2 rounded-xl border border-line bg-surface active:bg-surface-field"
      onPress={onPress}
    >
      <MaterialCommunityIcons name="fingerprint" size={20} color={colors.ink} />
      <Text className="text-base font-medium text-ink">Inloggen met vingerafdruk</Text>
    </Pressable>
  );
};

export default FingerprintButton;
