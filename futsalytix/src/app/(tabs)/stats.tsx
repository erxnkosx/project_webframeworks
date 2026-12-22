import { Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";

const Stats = () => {
  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Statistieken" />
      <View className="flex-1 items-center justify-center px-5">
        <Text className="text-center text-base text-ink">statistieken</Text>
      </View>
    </View>
  );
};

export default Stats;
