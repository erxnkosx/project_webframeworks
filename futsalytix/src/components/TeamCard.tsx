import { Text, View } from "react-native";
import type { MatchPlayer } from "../types";

interface TeamCardProps {
  title: string;
  players: MatchPlayer[];
  playerName: (userId: string) => string | undefined;
}

const TeamCard = ({ title, players, playerName }: TeamCardProps) => {
  return (
    <View className={`flex-1 rounded-2xl border-2 p-3 ${title === "LIME" ? "border-lime-dark bg-lime/30" : "border-ink bg-surface"}`}>
      <View className="mb-1 flex-row justify-between">
        <Text className="text-xs font-bold text-ink-muted">{title}</Text>
        <Text className="text-xs font-bold text-ink-muted">GOALS</Text>
      </View>
      {players.map((item) => (
        <View key={item.user_id} className="flex-row items-center justify-between gap-2 py-2">
          <Text className="flex-1 text-sm text-ink">{playerName(item.user_id)}</Text>
          <Text className="text-sm font-bold text-ink">{item.goals}</Text>
        </View>
      ))}
    </View>
  );
};

export default TeamCard;