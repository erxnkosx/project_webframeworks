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
