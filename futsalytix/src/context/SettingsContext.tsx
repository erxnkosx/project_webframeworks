import { createContext, useEffect, useState, type ReactNode } from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface ISettingsContext {
  reminderOn: boolean;
  reminderTime: string;
  fingerprintOn: boolean;
  loading: boolean;
  setReminderOn: (value: boolean) => void;
  setReminderTime: (value: string) => void;
  setFingerprintOn: (value: boolean) => void;
}

export const SettingsContext = createContext<ISettingsContext>({
  reminderOn: true,
  reminderTime: "evening",
  fingerprintOn: false,
  loading: true,
  setReminderOn: () => {},
  setReminderTime: () => {},
  setFingerprintOn: () => {},
});

const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [reminderOn, setReminderOn] = useState<boolean>(true);
  const [reminderTime, setReminderTime] = useState<string>("evening");

  const [fingerprintOn, setFingerprintOn] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const reminderOnValue: string | null = await AsyncStorage.getItem("reminderOn");
        const reminderTimeValue: string | null = await AsyncStorage.getItem("reminderTime");
        const fingerprintOnValue: string | null = await AsyncStorage.getItem("fingerprintOn");

        if (reminderOnValue !== null) {
          setReminderOn(reminderOnValue === "true");
        }
        if (reminderTimeValue !== null) {
          setReminderTime(reminderTimeValue);
        }
        if (fingerprintOnValue !== null) {
          setFingerprintOn(fingerprintOnValue === "true");
        }
      } catch (error) {
        Alert.alert("Fout", "De instellingen konden niet geladen worden.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }
    const storeData = async () => {
      try {
        await AsyncStorage.setItem("reminderOn", reminderOn.toString());
        await AsyncStorage.setItem("reminderTime", reminderTime);
        await AsyncStorage.setItem("fingerprintOn", fingerprintOn.toString());
      } catch (error) {
        Alert.alert("Fout", "De instellingen konden niet bewaard worden.");
      }
    };
    storeData();
  }, [reminderOn, reminderTime, fingerprintOn, loading]);


  return (
    <SettingsContext.Provider
      value={{
        reminderOn: reminderOn,
        reminderTime: reminderTime,
        fingerprintOn: fingerprintOn,
        loading: loading,
        setReminderOn: setReminderOn,
        setReminderTime: setReminderTime,
        setFingerprintOn: setFingerprintOn,
      }}
    >
      
      {children}
    </SettingsContext.Provider>
  );
};

export default SettingsProvider;