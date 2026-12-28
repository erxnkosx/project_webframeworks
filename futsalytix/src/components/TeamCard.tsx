import { Text, View } from "react-native";
import type { MatchPlayer } from "../types";
import StatCounter from "./StatCounter";

interface TeamCardProps {
  title: string;
  players: MatchPlayer[];
  playerName: (userId: string) => string | undefined;
  isAdmin: boolean;
  onUpdate: (userId: string, goals: number, assists: number) => void;
}

const TeamCard = ({ title, players, playerName, isAdmin, onUpdate }: TeamCardProps) => {
  return (
    <View
      className={`flex-1 rounded-2xl border-2 p-3 ${title === "LIME" ? "border-lime-dark bg-lime/30" : "border-ink bg-surface"}`}
    >
      <View className="mb-1 flex-row justify-between">
        <Text className="text-xs font-bold text-ink-muted">{title}</Text>
        {!isAdmin && <Text className="text-xs font-bold text-ink-muted">GOALS</Text>}
      </View>
      {players.map((item) => (
        <View key={item.user_id} className="py-2">
          <View className="flex-row items-center justify-between gap-2">
            <Text className="flex-1 text-sm text-ink">{playerName(item.user_id)}</Text>
            {!isAdmin && <Text className="text-sm font-bold text-ink">{item.goals}</Text>}
          </View>
          {isAdmin && (
            <>
              <StatCounter
                label="Goals"
                value={item.goals}
                onChange={(goals) => onUpdate(item.user_id, goals, item.assists)}
              />
              <StatCounter
                label="Assists"
                value={item.assists}
                onChange={(assists) => onUpdate(item.user_id, item.goals, assists)}
              />
            </>
          )}
        </View>
      ))}
    </View>
  );
};

export default TeamCard;
