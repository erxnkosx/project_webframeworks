import { Link, router } from "expo-router";
import { useContext, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import MatchCard from "../../components/MatchCard";
import MatchRow from "../../components/MatchRow";
import ScreenHeader from "../../components/ScreenHeader";
import { DataContext } from "../../context/DataContext";
import { ProfileContext } from "../../context/ProfileContext";

const Matches = () => {
  const {
    matches,
    players,
    loading,
    error,
    reload,
    myAttendance,
    attendingCount,
    setAttendance,
    teamScore,
    setHallReserved,
  } = useContext(DataContext);
  const { profile } = useContext(ProfileContext);
  const [hallError, setHallError] = useState<string | null>(null);
  const isAdmin = profile?.role === "admin";
  const nextMatch = matches.find((match) => new Date(match.starts_at) > new Date());
  const playedMatches = matches
    .filter((match) => new Date(match.starts_at) <= new Date())
    .reverse();

  const onReserve = async (matchId: number) => {
    setHallError(await setHallReserved(matchId, true));
  };

  return (
    <View className="flex-1 bg-surface-screen">
      <ScreenHeader
        title="Wedstrijden"
        onAdd={isAdmin ? () => router.push("/matches/new") : undefined}
      />
      {error && <Text className="px-5 pt-4 text-center text-sm text-red-600">{error}</Text>}
      {hallError && <Text className="px-5 pt-4 text-center text-sm text-red-600">{hallError}</Text>}
      {nextMatch && (
        <View className="px-5 pt-3">
          <MatchCard
            match={nextMatch}
            attendingCount={attendingCount(nextMatch.id)}
            playerCount={players.length}
            myAttendance={myAttendance(nextMatch.id)}
            onAttend={(status) => setAttendance(nextMatch.id, status)}
            isAdmin={isAdmin}
            onTeams={() => router.push(`/matches/teams/${nextMatch.id}`)}
            onReserve={() => onReserve(nextMatch.id)}
          />
          <Link href={`/matches/${nextMatch.id}`} asChild>
            <Pressable>
              <View className="mt-3 h-12 items-center justify-center rounded-xl border border-line bg-surface">
                <Text className="text-sm font-bold text-ink">Bekijk wedstrijd ›</Text>
              </View>
            </Pressable>
          </Link>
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
              <MatchRow
                match={item}
                limeScore={teamScore(item.id, "lime")}
                whiteScore={teamScore(item.id, "white")}
              />
            </Pressable>
          </Link>
        )}
        refreshing={loading}
        onRefresh={reload}
        ListEmptyComponent={
          <Text className="py-4 text-center text-sm text-ink-muted">Nog geen wedstrijden</Text>
        }
      />
    </View>
  );
};

export default Matches;
