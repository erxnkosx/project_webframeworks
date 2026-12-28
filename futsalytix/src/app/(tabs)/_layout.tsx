import * as Notifications from "expo-notifications";
import { NativeTabs } from "expo-router/native-tabs";
import { useContext, useEffect } from "react";
import { Platform } from "react-native";
import { DataContext } from "../../context/DataContext";
import { SettingsContext } from "../../context/SettingsContext";

const TabLayout = () => {
  const { matches } = useContext(DataContext);
  const { reminderOn, reminderTime, loading } = useContext(SettingsContext);
  const nextMatch = matches.find((match) => new Date(match.starts_at) > new Date());

  useEffect(() => {
    if (loading) {
      return;
    }

    let cancelled = false;

    const planReminder = async () => {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("reminders", {
          name: "Herinneringen",
          importance: Notifications.AndroidImportance.HIGH,
        });
      }

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") return;

      await Notifications.cancelAllScheduledNotificationsAsync();

      if (cancelled || !reminderOn || !nextMatch) return;

      const startsAt = new Date(nextMatch.starts_at);
      const time = startsAt.toLocaleTimeString("nl-BE", { hour: "2-digit", minute: "2-digit" });
      const remindAt = new Date(nextMatch.starts_at);

      if (reminderTime === "evening") {
        remindAt.setDate(remindAt.getDate() - 1);
        remindAt.setHours(20, 0, 0, 0);
      } else {
        remindAt.setHours(remindAt.getHours() - 3);
      }

      if (remindAt > new Date()) {
        await Notifications.scheduleNotificationAsync({
          identifier: "match-reminder",
          content: {
            title: reminderTime === "evening" ? "Futsal morgen!" : "Futsal binnen 3 uur",
            body: `Om ${time} in ${nextMatch.location}`,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DATE,
            date: remindAt,
            channelId: "reminders",
          },
        });
      }
    };
    planReminder();

    return () => {
      cancelled = true;
    };
  }, [nextMatch?.id, reminderOn, reminderTime, loading]);

  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Wedstrijden</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_today" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="players">
        <NativeTabs.Trigger.Label>Selectie</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.2" md="group" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Statistieken</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profiel</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person" md="person" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
};

export default TabLayout;
