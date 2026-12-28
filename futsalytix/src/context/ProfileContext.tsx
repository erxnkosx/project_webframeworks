import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { AuthContext } from "./AuthContext";
import type { Group, Profile } from "../types";

interface IProfileContext {
  profile: Profile | null;
  group: Group | null;
  loading: boolean;
  error: string | null;
}

export const ProfileContext = createContext<IProfileContext>({
  profile: null,
  group: null,
  loading: false,
  error: null,
});

const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { session } = useContext(AuthContext);
  const userId = session?.user.id;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setGroup(null);
      return;
    }

    let cancel = false;

    const loadProfile = async () => {
      setLoading(true);
      setError(null);

      const profileResult = await supabase.from("profiles").select("*").eq("id", userId).single();
      if (cancel) return;
      if (profileResult.error) {
        setError(profileResult.error.message);
        setLoading(false);
        return;
      }

      const groupResult = await supabase
        .from("groups")
        .select("*")
        .eq("id", profileResult.data.group_id)
        .single();
      if (cancel) return;
      if (groupResult.error) {
        setError(groupResult.error.message);
      } else {
        setProfile(profileResult.data);
        setGroup(groupResult.data);
      }
      setLoading(false);
    };

    loadProfile();

    return () => {
      cancel = true;
    };
  }, [userId]);

  return (
    <ProfileContext.Provider
      value={{ profile: profile, group: group, loading: loading, error: error }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export default ProfileProvider;
