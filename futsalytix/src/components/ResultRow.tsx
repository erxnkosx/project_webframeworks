import { Text, View } from "react-native";
import type { Match, MatchPlayer } from "../types";

interface ResultRowProps {
  match: Match;
  row: MatchPlayer;
  limeScore: number;
  whiteScore: number;
}

const ResultRow = ({ match, row, limeScore, whiteScore }: ResultRowProps) => {
  const date = new Date(match.starts_at).toLocaleDateString("nl-BE", {
    day: "numeric",
    month: "short",
  });
  const isLime = row.team === "lime";
  const ownScore = isLime ? limeScore : whiteScore;
  const otherScore = isLime ? whiteScore : limeScore;

  let result = "gelijk";
  if (ownScore > otherScore) {
    result = "gewonnen";
  } else if (ownScore < otherScore) {
    result = "verloren";
  }

  return (
    <View className="flex-row items-center gap-3 border-b border-line py-3">
      <Text className="w-14 text-xs text-ink-muted">{date}</Text>
      <View
        className={`w-14 items-center rounded-lg border-2 py-1 ${isLime ? "border-lime bg-lime" : "border-ink bg-surface"}`}
      >
        <Text className="text-xs font-bold text-ink">{isLime ? "Lime" : "Wit"}</Text>
      </View>
      <View className="flex-1 gap-1">
        <Text className="text-sm font-bold text-ink">
          {limeScore} – {whiteScore} · {result}
        </Text>
        <Text className="text-xs text-ink-muted">
          {row.goals} goals · {row.assists} assists
        </Text>
      </View>
    </View>
  );
};

export default ResultRow;
