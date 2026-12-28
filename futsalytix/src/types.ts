export interface Profile {
  id: string;
  name: string;
  group_id: number;
  role: string;
}

export interface Group {
  id: number;
  name: string;
  code: string;
}

export interface Match {
  id: number;
  group_id: number;
  starts_at: string;
  location: string;
  hall_reserved: boolean;
}

export interface Attendance {
  match_id: number;
  user_id: string;
  status: string;
}

export interface MatchPlayer {
  match_id: number;
  user_id: string;
  team: string | null;
  goals: number;
  assists: number;
}

export interface PlayerStats {
  played: number;
  goals: number;
  assists: number;
}
