import { router, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import ScreenFooter from "../../../components/ScreenFooter";
import TeamList from "../../../components/TeamList";
import { DataContext } from "../../../context/DataContext";

const Teams = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { players, attendees, saveTeams } = useContext(DataContext);
  const [lime, setLime] = useState<string[]>([]);
  const [white, setWhite] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const shuffle = () => {
    let rest = attendees(Number(id));
    const newLime: string[] = [];
    const newWhite: string[] = [];

    while (rest.length > 0) {
      const playerId = rest[Math.floor(Math.random() * rest.length)];
      if (newLime.length === newWhite.length) {
        newLime.push(playerId);
      } else {
        newWhite.push(playerId);
      }
      rest = rest.filter((item) => item !== playerId);
    }

    setLime(newLime);
    setWhite(newWhite);
  };

  useEffect(() => {
    shuffle();
  }, []);

  const onConfirm = async () => {
    setBusy(true);
    const message = await saveTeams(Number(id), lime, white);
    setBusy(false);

    if (message) {
      setError(message);
    } else {
      router.back();
    }
  };

  return (
    <View className="flex-1">
      <ScrollView contentContainerClassName="px-5 py-6">
        <Text className="mb-6 text-center text-sm text-ink-muted">
          {lime.length + white.length} spelers · {lime.length} tegen {white.length}
        </Text>

        {lime.length === 0 ? (
          <Text className="text-center text-sm text-ink-muted">Nog geen spelers aangemeld</Text>
        ) : (
          <View className="flex-row gap-3">
            <TeamList title="Team Lime" playerIds={lime} players={players} />
            <TeamList title="Team Wit" playerIds={white} players={players} />
          </View>
        )}

        {error && <Text className="mt-4 text-center text-sm text-red-600">{error}</Text>}

        <Pressable
          className="mt-6 h-12 items-center justify-center rounded-xl border border-line bg-surface active:bg-surface-field"
          onPress={shuffle}
        >
          <Text className="text-base font-bold text-ink">Opnieuw schudden</Text>
        </Pressable>
      </ScrollView>

      <ScreenFooter title="Bevestigen" onPress={onConfirm} disabled={busy || lime.length === 0} />
    </View>
  );
};

export default Teams;
