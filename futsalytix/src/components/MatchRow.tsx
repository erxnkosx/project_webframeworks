import { Text, View } from "react-native";
import type { Match } from "../types";

interface MatchRowProps {
  match: Match;
  limeScore: number;
  whiteScore: number;
}

const MatchRow = ({ match, limeScore, whiteScore }: MatchRowProps) => {
  const date = new Date(match.starts_at).toLocaleDateString("nl-BE", {
    day: "numeric",
    month: "short",
  });

  return (
    <View className="flex-row items-center gap-2 border-b border-line px-3 py-2">
      <Text className="flex-1 text-sm font-semibold text-ink">{date}</Text>
      <View className="h-9 w-10 items-center justify-center rounded-xl bg-lime">
        <Text className="text-sm font-bold text-ink">{limeScore}</Text>
      </View>
      <View className="h-9 w-10 items-center justify-center rounded-xl border-2 border-ink bg-surface">
        <Text className="text-sm font-bold text-ink">{whiteScore}</Text>
      </View>
      <Text className="px-1 text-2xl text-ink">›</Text>
    </View>
  );
};

export default MatchRow;
