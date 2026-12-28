import { Link } from "expo-router";
import { useContext } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import PlayerRow from "../../components/PlayerRow";
import ScreenHeader from "../../components/ScreenHeader";
import { DataContext } from "../../context/DataContext";

const Players = () => {
  const { players, playerStats } = useContext(DataContext);

  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Selectie" />
      <Text className="px-5 py-3 text-sm text-ink-muted">{players.length} spelers</Text>

      <FlatList
        className="flex-1"
        contentContainerClassName="px-5 pb-4"
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const stats = playerStats(item.id);
          return (
            <Link href={`/players/${item.id}`} asChild>
              <Pressable>
                <PlayerRow
                  name={item.name}
                  played={stats.played}
                  goals={stats.goals}
                  assists={stats.assists}
                />
              </Pressable>
            </Link>
          );
        }}
      />
    </View>
  );
};

export default Players;
