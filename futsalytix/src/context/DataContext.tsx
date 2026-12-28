import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { Attendance, Match, MatchPlayer, PlayerStats, Profile } from "../types";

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
  playerStats: (playerId: string) => PlayerStats;
  attendees: (matchId: number) => string[];
  addMatch: (startsAt: Date, location: string) => Promise<string | null>;
  deleteMatch: (matchId: number) => Promise<string | null>;
  setHallReserved: (matchId: number, reserved: boolean) => Promise<string | null>;
  saveTeams: (matchId: number, lime: string[], white: string[]) => Promise<string | null>;
  updateStats: (
    matchId: number,
    playerId: string,
    goals: number,
    assists: number,
  ) => Promise<string | null>;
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
  playerStats: () => ({ played: 0, goals: 0, assists: 0 }),
  attendees: () => [],
  addMatch: async () => null,
  deleteMatch: async () => null,
  setHallReserved: async () => null,
  saveTeams: async () => null,
  updateStats: async () => null,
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
    const attendance = attendances.find(
      (item) => item.match_id === matchId && item.user_id === userId,
    );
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

    const { error } = await supabase
      .from("attendances")
      .upsert({ match_id: matchId, user_id: userId, status: status });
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

  const playerStats = (playerId: string) => {
    const rows = matchPlayers.filter((item) => {
      const match = matches.find((match) => match.id === item.match_id);
      return (
        item.user_id === playerId && match !== undefined && new Date(match.starts_at) <= new Date()
      );
    });

    return {
      played: rows.length,
      goals: rows.reduce((total, item) => total + item.goals, 0),
      assists: rows.reduce((total, item) => total + item.assists, 0),
    };
  };

  const attendees = (matchId: number) => {
    return attendances
      .filter((item) => item.match_id === matchId && item.status === "in")
      .map((item) => item.user_id);
  };

  const addMatch = async (startsAt: Date, location: string) => {
    const groupId = players.find((player) => player.id === userId)?.group_id;
    if (!groupId) return "Je groep werd niet gevonden.";

    const { error } = await supabase
      .from("matches")
      .insert({ group_id: groupId, starts_at: startsAt.toISOString(), location: location });
    if (error) return error.message;

    reload();
    return null;
  };

  const deleteMatch = async (matchId: number) => {
    const { error } = await supabase.from("matches").delete().eq("id", matchId);
    if (error) return error.message;

    reload();
    return null;
  };

  const setHallReserved = async (matchId: number, reserved: boolean) => {
    const { error } = await supabase
      .from("matches")
      .update({ hall_reserved: reserved })
      .eq("id", matchId);
    if (error) return error.message;

    reload();
    return null;
  };

  const saveTeams = async (matchId: number, lime: string[], white: string[]) => {
    const deleteResult = await supabase.from("match_players").delete().eq("match_id", matchId);
    if (deleteResult.error) return deleteResult.error.message;

    const rows = [
      ...lime.map((id) => ({ match_id: matchId, user_id: id, team: "lime" })),
      ...white.map((id) => ({ match_id: matchId, user_id: id, team: "white" })),
    ];
    const insertResult = await supabase.from("match_players").insert(rows);
    if (insertResult.error) {
      reload();
      return insertResult.error.message;
    }

    reload();
    return null;
  };

  const updateStats = async (matchId: number, playerId: string, goals: number, assists: number) => {
    setMatchPlayers((matchPlayers) =>
      matchPlayers.map((item) =>
        item.match_id === matchId && item.user_id === playerId
          ? { ...item, goals: goals, assists: assists }
          : item,
      ),
    );

    const { error } = await supabase
      .from("match_players")
      .update({ goals: goals, assists: assists })
      .eq("match_id", matchId)
      .eq("user_id", playerId);
    if (error) {
      reload();
      return error.message;
    }
    return null;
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
        playerStats: playerStats,
        attendees: attendees,
        addMatch: addMatch,
        deleteMatch: deleteMatch,
        setHallReserved: setHallReserved,
        saveTeams: saveTeams,
        updateStats: updateStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
