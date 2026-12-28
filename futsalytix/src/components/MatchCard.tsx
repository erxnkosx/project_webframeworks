import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { colors } from "../theme";
import type { Match } from "../types";
import PrimaryButton from "./PrimaryButton";

interface MatchCardProps {
  match: Match;
  attendingCount: number;
  playerCount: number;
  myAttendance: string | null;
  onAttend: (status: string) => void;
  isAdmin: boolean;
  onTeams: () => void;
  onReserve: () => void;
}

const MatchCard = ({
  match,
  attendingCount,
  playerCount,
  myAttendance,
  onAttend,
  isAdmin,
  onTeams,
  onReserve,
}: MatchCardProps) => {
  const startsAt = new Date(match.starts_at);
  const date = startsAt.toLocaleDateString("nl-BE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = startsAt.toLocaleTimeString("nl-BE", { hour: "2-digit", minute: "2-digit" });

  return (
    <View className="rounded-2xl bg-ink p-5">
      <Text className="text-xs font-bold tracking-widest text-lime">VOLGENDE MATCH</Text>
      <Text className="mt-2 text-2xl font-bold text-surface">
        {date[0].toUpperCase() + date.slice(1)}
      </Text>

      <View className="mt-2 flex-row items-center gap-3">
        <View className="flex-row items-center gap-1">
          <MaterialCommunityIcons name="clock-outline" size={16} color={colors.surface} />
          <Text className="text-xs text-ink-subtle">{time}</Text>
        </View>
        <Text className="flex-1 text-xs text-ink-subtle">{match.location}</Text>
      </View>
      <Text className="mt-5 text-xs font-bold text-surface">
        {attendingCount} van {playerCount} spelers aangemeld
      </Text>

      <View className="mt-4 flex-row gap-3">
        <Pressable
          className={`h-12 flex-1 items-center justify-center rounded-xl border ${myAttendance === "in" ? "border-lime bg-lime" : "border-surface"}`}
          onPress={() => onAttend("in")}
        >
          <Text
            className={`text-sm font-bold ${myAttendance === "in" ? "text-ink" : "text-surface"}`}
          >
            Ik ben erbij
          </Text>
        </Pressable>
        <Pressable
          className={`h-12 flex-1 items-center justify-center rounded-xl border ${myAttendance === "out" ? "border-lime bg-lime" : "border-surface"}`}
          onPress={() => onAttend("out")}
        >
          <Text
            className={`text-sm font-bold ${myAttendance === "out" ? "text-ink" : "text-surface"}`}
          >
            Kan niet
          </Text>
        </Pressable>
      </View>

      {isAdmin && (
        <View className="mt-3">
          <PrimaryButton title="Teams verdelen" onPress={onTeams} />
        </View>
      )}

      {match.hall_reserved && (
        <Text className="mt-4 text-xs text-ink-subtle">De zaal is gereserveerd door de admin</Text>
      )}
      {!match.hall_reserved && isAdmin && (
        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-xs text-ink-subtle">Zaal nog niet gereserveerd</Text>
          <Pressable onPress={onReserve}>
            <Text className="text-xs font-bold text-lime">Zaal reserveren →</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default MatchCard;
