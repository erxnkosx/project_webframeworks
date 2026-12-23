import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { Attendance, Match, MatchPlayer, Profile } from "../types";

interface IDataContext {
  matches: Match[];
  players: Profile[];
  matchPlayers: MatchPlayer[];
  loading: boolean;
  error: string | null;
  reload: () => void;
  myAttendance: (matchId: number) => string | null;
  attendingCount: (matchId: number) => number;
  setAttendance: (matchId: number, status: string) => Promise<void>;
  teamScore: (matchId: number, team: string) => number;
}

export const DataContext = createContext<IDataContext>({
  matches: [],
  players: [],
  matchPlayers: [],
  loading: false,
  error: null,
  reload: () => {},
  myAttendance: () => null,
  attendingCount: () => 0,
  setAttendance: async () => {},
  teamScore: () => 0,
});

const DataProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [matches, setMatches] = useState<Match[]>([]);
  const [players, setPlayers] = useState<Profile[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [matchPlayers, setMatchPlayers] = useState<MatchPlayer[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState<number>(0);

  useEffect(() => {
    if (!userId) {
      setMatches([]);
      setPlayers([]);
      setAttendances([]);
      setMatchPlayers([]);
      return;
    }

    let cancel = false;

    const loadData = async () => {
      setLoading(true);
      setError(null);

      const matchesResult = await supabase.from("matches").select("*").order("starts_at");
      const playersResult = await supabase.from("profiles").select("*").order("name");
      const attendancesResult = await supabase.from("attendances").select("*");
      const matchPlayersResult = await supabase.from("match_players").select("*");

      if (cancel) return;

      if (matchesResult.error) {
        setError(matchesResult.error.message);
      } else if (playersResult.error) {
        setError(playersResult.error.message);
      } else if (attendancesResult.error) {
        setError(attendancesResult.error.message);
      } else if (matchPlayersResult.error) {
        setError(matchPlayersResult.error.message);
      } else {
        setMatches(matchesResult.data);
        setPlayers(playersResult.data);
        setAttendances(attendancesResult.data);
        setMatchPlayers(matchPlayersResult.data);
      }
      setLoading(false);
    };

    loadData();

    return () => {
      cancel = true;
    };
  }, [userId, trigger]);

  const reload = () => {
    setTrigger((trigger) => trigger + 1);
  };

  const myAttendance = (matchId: number) => {
    const attendance = attendances.find((item) => item.match_id === matchId && item.user_id === userId);
    return attendance ? attendance.status : null;
  };

  const attendingCount = (matchId: number) => {
    return attendances.filter((item) => item.match_id === matchId && item.status === "in").length;
  };

  const setAttendance = async (matchId: number, status: string) => {
    if (!userId) return;

    setAttendances((attendances) => [
      ...attendances.filter((item) => !(item.match_id === matchId && item.user_id === userId)),
      { match_id: matchId, user_id: userId, status: status },
    ]);

    const { error } = await supabase.from("attendances").upsert({ match_id: matchId, user_id: userId, status: status });
    if (error) {
      setError(error.message);
      reload();
    }
  };

  const teamScore = (matchId: number, team: string) => {
    return matchPlayers
      .filter((item) => item.match_id === matchId && item.team === team)
      .reduce((total, item) => total + item.goals, 0);
  };

  return (
    <DataContext.Provider
      value={{
        matches: matches,
        players: players,
        matchPlayers: matchPlayers,
        loading: loading,
        error: error,
        reload: reload,
        myAttendance: myAttendance,
        attendingCount: attendingCount,
        setAttendance: setAttendance,
        teamScore: teamScore,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;