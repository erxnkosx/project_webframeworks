import { useContext } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { DataContext } from "../../context/DataContext";
import MatchCard from "../../components/MatchCard";
import MatchRow from "../../components/MatchRow";
import ScreenHeader from "../../components/ScreenHeader";
import { Link } from "expo-router";

const Matches = () => {
  const { matches, players, loading, error, reload, myAttendance, attendingCount, setAttendance, teamScore } = useContext(DataContext);
  const nextMatch = matches.find((match) => new Date(match.starts_at) > new Date());
  const playedMatches = matches.filter((match) => new Date(match.starts_at) <= new Date()).reverse();
  
  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader title="Wedstrijden" />
      {error && <Text className="px-5 pt-4 text-center text-sm text-red-600">{error}</Text>}
      {nextMatch && (
        <View className="px-5 pt-3">
          <MatchCard
            match={nextMatch}
            attendingCount={attendingCount(nextMatch.id)}
            playerCount={players.length}
            myAttendance={myAttendance(nextMatch.id)}
            onAttend={(status) => setAttendance(nextMatch.id, status)}
          />
          <Link href={`/matches/${nextMatch.id}`} className="py-3 text-center text-sm font-bold text-ink"> Bekijk wedstrijd › </Link>
        </View>
      )}

      <FlatList
        className="flex-1"
        contentContainerClassName="px-5 py-4"
        data={playedMatches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Link href={`/matches/${item.id}`} asChild>
            <Pressable>
              <MatchRow match={item} limeScore={teamScore(item.id, "lime")} whiteScore={teamScore(item.id, "white")} />
            </Pressable>
          </Link>
        )}
        refreshing={loading}
        onRefresh={reload}
        ListEmptyComponent={<Text className="py-4 text-center text-sm text-ink-muted">Nog geen wedstrijden</Text>}
      />
    </View>
  );
};

export default Matches;