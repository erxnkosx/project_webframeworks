import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface IAuthContext {
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (
    name: string,
    email: string,
    password: string,
    groupCode: string,
  ) => Promise<string | null>;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<IAuthContext>({
  session: null,
  loading: true,
  signIn: async () => null,
  signUp: async () => null,
  signOut: async () => {},
});

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  };

  const signUp = async (name: string, email: string, password: string, groupCode: string) => {
    const code = groupCode.trim().toUpperCase();

    if (name.trim() === "") return "Vul je naam in.";

    const { data: exists, error: codeError } = await supabase.rpc("group_code_exists", {
      group_code: code,
    });
    if (codeError) return codeError.message;
    if (!exists) return "Deze groepscode bestaat niet.";

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name: name.trim(), group_code: code } },
    });
    if (error) return error.message;
    if (!data.session) return "Bevestig eerst je e-mailadres via de mail die je kreeg.";
    return null;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider
      value={{
        session: session,
        loading: loading,
        signIn: signIn,
        signUp: signUp,
        signOut: signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
