import { Text, View } from "react-native";
import type { Profile } from "../types";

interface TeamListProps {
  title: string;
  playerIds: string[];
  players: Profile[];
}

const TeamList = ({ title, playerIds, players }: TeamListProps) => {
  return (
    <View
      className={`flex-1 rounded-2xl border-2 p-3 ${title === "Team Lime" ? "border-lime-dark bg-lime/30" : "border-ink bg-surface"}`}
    >
      <Text className="mb-1 text-sm font-bold text-ink">{title}</Text>
      {playerIds.map((id) => (
        <Text key={id} className="py-2 text-sm text-ink">
          {players.find((player) => player.id === id)?.name}
        </Text>
      ))}
    </View>
  );
};

export default TeamList;
