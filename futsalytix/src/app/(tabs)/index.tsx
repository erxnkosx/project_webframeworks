import { Text, View } from "react-native";
import ScreenHeader from "../../components/ScreenHeader";

const Matches = () => {
  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Wedstrijden" />
      <View className="flex-1 items-center justify-center px-5">
        <Text className="text-center text-base text-ink">wedstrijden</Text>
      </View>
    </View>
  );
};

export default Matches;
