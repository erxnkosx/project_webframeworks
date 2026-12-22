import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenHeaderProps {
  title: string;
}

const ScreenHeader = ({ title }: ScreenHeaderProps) => {
  return (
    <View className="bg-surface">
      <SafeAreaView edges={["top"]}>
        <View className="h-[74px] items-center justify-center px-5">
          <Text className="text-lg font-bold text-ink">{title}</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ScreenHeader;
