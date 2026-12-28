import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme";

interface ScreenHeaderProps {
  title: string;
  onAdd?: () => void;
}

const ScreenHeader = ({ title, onAdd }: ScreenHeaderProps) => {
  return (
    <View className="bg-surface">
      <SafeAreaView edges={["top"]}>
        <View className="h-[74px] items-center justify-center px-5">
          <Text className="text-lg font-bold text-ink">{title}</Text>
          {onAdd && (
            <Pressable
              className="absolute right-5 top-[15px] h-11 w-11 items-center justify-center rounded-xl bg-lime active:bg-lime-dark"
              onPress={onAdd}
            >
              <MaterialCommunityIcons name="plus" size={22} color={colors.ink} />
            </Pressable>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ScreenHeader;
