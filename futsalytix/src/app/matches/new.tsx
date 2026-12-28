import { router } from "expo-router";
import { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text } from "react-native";
import FormField from "../../components/FormField";
import ScreenFooter from "../../components/ScreenFooter";
import { DataContext } from "../../context/DataContext";

const NewMatch = () => {
  const { addMatch } = useContext(DataContext);
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<boolean>(false);

  const onSave = async () => {
    const startsAt = new Date(date + "T" + time);

    if (isNaN(startsAt.getTime())) {
      setError("Vul een geldige datum en een geldig uur in, bv. 2027-01-16 en 19:00.");
      return;
    }
    if (location === "") {
      setError("Vul een zaal in.");
      return;
    }

    setBusy(true);
    const message = await addMatch(startsAt, location);
    setBusy(false);

    if (message) {
      setError(message);
    } else {
      router.back();
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="grow px-5 pt-8">
        <FormField label="Datum" placeholder="2027-01-16" value={date} onChangeText={setDate} />
        <FormField label="Uur" placeholder="19:00" value={time} onChangeText={setTime} />
        <FormField
          label="Zaal"
          placeholder="Sporthal Puurs Sint-Amands"
          value={location}
          onChangeText={setLocation}
        />

        {error && <Text className="mb-4 text-center text-sm text-red-600">{error}</Text>}
      </ScrollView>

      <ScreenFooter title="Bewaren" onPress={onSave} disabled={busy} />
    </KeyboardAvoidingView>
  );
};

export default NewMatch;
