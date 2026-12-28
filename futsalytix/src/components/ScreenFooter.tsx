import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PrimaryButton from "./PrimaryButton";

interface ScreenFooterProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
}

const ScreenFooter = ({ title, onPress, disabled }: ScreenFooterProps) => {
  return (
    <View className="border-t border-line bg-surface">
      <SafeAreaView edges={["bottom"]}>
        <View className="px-5 py-3">
          <PrimaryButton title={title} onPress={onPress} disabled={disabled} />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ScreenFooter;
