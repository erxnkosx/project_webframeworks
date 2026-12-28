import { useContext, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import PodiumCard from "../../components/PodiumCard";
import RankRow from "../../components/RankRow";
import ScreenHeader from "../../components/ScreenHeader";
import { DataContext } from "../../context/DataContext";

const choices = ["Goals", "Assists", "Gespeeld"];

const Stats = () => {
  const { players, playerStats } = useContext(DataContext);
  const [choice, setChoice] = useState<string>("Goals");

  const ranking = players
    .map((player) => {
      const stats = playerStats(player.id);
      let value = stats.goals;
      if (choice === "Assists") {
        value = stats.assists;
      } else if (choice === "Gespeeld") {
        value = stats.played;
      }
      return { id: player.id, name: player.name, value: value };
    })
    .sort((a, b) => b.value - a.value);

  const first = ranking[0];
  const second = ranking[1];
  const third = ranking[2];
  const highest = first ? first.value : 0;
  const label = choice.toLowerCase();

  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Statistieken" />

      <View className="px-5 pt-4">
        <View className="flex-row rounded-xl bg-surface-field p-1">
          {choices.map((item) => (
            <Pressable
              key={item}
              className={`h-10 flex-1 items-center justify-center rounded-xl ${choice === item ? "bg-ink" : ""}`}
              onPress={() => setChoice(item)}
            >
              <Text
                className={`text-xs font-bold ${choice === item ? "text-surface" : "text-ink-muted"}`}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <View className="mt-4 flex-row items-end gap-2">
          {second ? (
            <PodiumCard place={2} name={second.name} value={second.value} label={label} />
          ) : (
            <View className="flex-1" />
          )}
          {first ? (
            <PodiumCard place={1} name={first.name} value={first.value} label={label} />
          ) : (
            <View className="flex-1" />
          )}
          {third ? (
            <PodiumCard place={3} name={third.name} value={third.value} label={label} />
          ) : (
            <View className="flex-1" />
          )}
        </View>

        <Text className="mt-6 text-base font-semibold text-ink">Verder in de ranglijst</Text>
      </View>

      <FlatList
        className="flex-1"
        contentContainerClassName="px-5 pb-4"
        data={ranking.slice(3)}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <RankRow
            place={index + 4}
            name={item.name}
            value={item.value}
            percent={highest === 0 ? 0 : (item.value / highest) * 100}
          />
        )}
        ListEmptyComponent={
          <Text className="py-4 text-sm text-ink-muted">Nog geen andere spelers</Text>
        }
      />
    </View>
  );
};

export default Stats;
