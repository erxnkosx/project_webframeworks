import { useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { ScrollView, Text, View } from "react-native";
import ResultRow from "../../components/ResultRow";
import StatBox from "../../components/StatBox";
import { DataContext } from "../../context/DataContext";
import { ProfileContext } from "../../context/ProfileContext";

const PlayerDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { matches, players, matchPlayers, teamScore, playerStats } = useContext(DataContext);
  const { group } = useContext(ProfileContext);

  const player = players.find((player) => player.id === id);

  if (!player) {
    return <Text className="p-5 text-center text-base text-ink">Niet gevonden</Text>;
  }

  const stats = playerStats(player.id);
  const goalsPerMatch = stats.played === 0 ? 0 : stats.goals / stats.played;
  const assistsPerMatch = stats.played === 0 ? 0 : stats.assists / stats.played;

  const initials = player.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  const playedMatches = matches
    .filter((match) => new Date(match.starts_at) <= new Date())
    .reverse();

  return (
    <ScrollView contentContainerClassName="px-5 py-6">
      <View className="h-20 w-20 items-center justify-center self-center rounded-full border-2 border-ink bg-lime/30">
        <Text className="text-2xl font-bold text-ink">{initials}</Text>
      </View>
      <Text className="mt-3 text-center text-2xl font-bold text-ink">{player.name}</Text>
      <Text className="mt-1 text-center text-sm text-ink-muted">Lid van {group?.name}</Text>

      <View className="mt-5 flex-row gap-3">
        <StatBox label="Gespeeld" value={stats.played} />
        <StatBox label="Goals" value={stats.goals} lime />
        <StatBox label="Assists" value={stats.assists} />
      </View>

      <View className="mt-3 flex-row gap-3">
        <Text className="flex-1 rounded-xl bg-surface-field py-2 text-center text-xs font-semibold text-ink">
          {goalsPerMatch.toFixed(1)} goals per match
        </Text>
        <Text className="flex-1 rounded-xl bg-surface-field py-2 text-center text-xs font-semibold text-ink">
          {assistsPerMatch.toFixed(1)} assists per match
        </Text>
      </View>

      <Text className="mb-3 mt-6 text-lg font-bold text-ink">Recente wedstrijden</Text>
      {stats.played === 0 && (
        <Text className="text-sm text-ink-muted">Nog geen wedstrijden gespeeld</Text>
      )}
      {playedMatches.map((match) => {
        const row = matchPlayers.find(
          (item) => item.match_id === match.id && item.user_id === player.id,
        );
        if (!row) return null;

        return (
          <ResultRow
            key={match.id}
            match={match}
            row={row}
            limeScore={teamScore(match.id, "lime")}
            whiteScore={teamScore(match.id, "white")}
          />
        );
      })}
    </ScrollView>
  );
};

export default PlayerDetail;
