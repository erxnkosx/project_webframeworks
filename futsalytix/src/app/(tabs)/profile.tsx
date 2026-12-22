import { useContext } from "react";
import { Pressable, Text, View } from "react-native";
import { AuthContext } from "../../context/AuthContext";
import ScreenHeader from "../../components/ScreenHeader";

const Profile = () => {
  const { signOut } = useContext(AuthContext);

  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Profiel" />
      <View className="px-5 pt-7">
        <View className="rounded-2xl border border-line bg-surface px-4 py-1">
          <Pressable className="h-11 justify-center" onPress={signOut}>
            <Text className="text-sm font-semibold text-ink">Uitloggen</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default Profile;
