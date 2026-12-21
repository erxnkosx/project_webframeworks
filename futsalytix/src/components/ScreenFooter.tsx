import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrimaryButton from "./PrimaryButton";

interface ScreenFooterProps {
  title: string;
}

const ScreenFooter = ({ title }: ScreenFooterProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View className="border-t border-line bg-surface px-5 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
      <PrimaryButton title={title} />
    </View>
  );
};

export default ScreenFooter;