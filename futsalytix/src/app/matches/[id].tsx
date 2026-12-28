import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createEventInCalendarAsync, requestCalendarPermissionsAsync } from "expo-calendar/legacy";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import TeamCard from "../../components/TeamCard";
import { DataContext } from "../../context/DataContext";
import { ProfileContext } from "../../context/ProfileContext";
import { colors } from "../../theme";

const MatchDetail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { matches, players, matchPlayers, teamScore, updateStats, deleteMatch } =
    useContext(DataContext);
  const { profile } = useContext(ProfileContext);
  const [error, setError] = useState<string | null>(null);
  const isAdmin = profile?.role === "admin";

  const match = matches.find((match) => match.id === Number(id));

  if (!match) {
    return <Text className="p-5 text-center text-base text-ink">Niet gevonden</Text>;
  }

  const startsAt = new Date(match.starts_at);
  const date = startsAt.toLocaleDateString("nl-BE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = startsAt.toLocaleTimeString("nl-BE", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const limePlayers = matchPlayers.filter(
    (item) => item.match_id === match.id && item.team === "lime",
  );
  const whitePlayers = matchPlayers.filter(
    (item) => item.match_id === match.id && item.team === "white",
  );

  const playerName = (userId: string) => {
    return players.find((player) => player.id === userId)?.name;
  };

  const onUpdate = async (userId: string, goals: number, assists: number) => {
    setError(await updateStats(match.id, userId, goals, assists));
  };

  const onDelete = async () => {
    const message = await deleteMatch(match.id);
    if (message) {
      setError(message);
    } else {
      router.back();
    }
  };

  const confirmDelete = () => {
    Alert.alert("Wedstrijd verwijderen", "Ben je zeker? Dit kan je niet ongedaan maken.", [
      { text: "Annuleren", style: "cancel" },
      { text: "Verwijderen", style: "destructive", onPress: onDelete },
    ]);
  };

  const addToCalendar = async () => {
    try {
      const permission = await requestCalendarPermissionsAsync();
      if (!permission.granted) {
        router.push("/calender-denied");
        return;
      }

      const endsAt = new Date(match.starts_at);
      endsAt.setHours(endsAt.getHours() + 1);

      await createEventInCalendarAsync({
        title: "Futsal",
        location: match.location,
        startDate: startsAt,
        endDate: endsAt,
      });
    } catch (error) {
      Alert.alert("Fout", "De wedstrijd kon niet in je agenda gezet worden.");
    }
  };

  return (
    <ScrollView contentContainerClassName="px-5 py-6">
      <Text className="text-center text-sm font-bold text-ink">
        {date} · {time}
      </Text>
      <Text className="mt-1 text-center text-xs text-ink-muted">{match.location}</Text>
      <Text className="my-6 text-center text-3xl font-bold text-ink">
        Lime {teamScore(match.id, "lime")} – {teamScore(match.id, "white")} Wit{" "}
      </Text>

      {limePlayers.length === 0 && whitePlayers.length === 0 ? (
        <Text className="text-center text-sm text-ink-muted">Teams nog niet verdeeld</Text>
      ) : (
        <View className="flex-row gap-3">
          <TeamCard
            title="LIME"
            players={limePlayers}
            playerName={playerName}
            isAdmin={isAdmin}
            onUpdate={onUpdate}
          />
          <TeamCard
            title="WIT"
            players={whitePlayers}
            playerName={playerName}
            isAdmin={isAdmin}
            onUpdate={onUpdate}
          />
        </View>
      )}

      {error && <Text className="mt-4 text-center text-sm text-red-600">{error}</Text>}

      {startsAt > new Date() && (
        <Pressable
          className="mt-6 h-12 flex-row items-center justify-center gap-2 rounded-xl border border-line bg-surface active:bg-surface-field"
          onPress={addToCalendar}
        >
          <MaterialCommunityIcons name="calendar-blank-outline" size={20} color={colors.ink} />
          <Text className="text-base font-bold text-ink">Zet in agenda</Text>
        </Pressable>
      )}

      {isAdmin && (
        <Pressable className="mt-3 h-12 items-center justify-center" onPress={confirmDelete}>
          <Text className="text-sm font-bold text-ink">Wedstrijd verwijderen</Text>
        </Pressable>
      )}
    </ScrollView>
  );
};

export default MatchDetail;
