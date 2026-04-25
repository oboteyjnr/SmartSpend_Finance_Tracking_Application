import * as Notifications from 'expo-notifications';

let handlerInitialized = false;

function buildNotificationBehavior() {
  return {
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  };
}

export function ensureNotificationHandler() {
  if (handlerInitialized) {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => buildNotificationBehavior(),
  });

  handlerInitialized = true;
}

export async function requestNotificationPermission() {
  ensureNotificationHandler();

  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  if (existingStatus === 'granted') {
    return true;
  }

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleDailyReminder(hour, minute) {
  ensureNotificationHandler();

  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.setNotificationChannelAsync('smartspend-reminders', {
    name: 'SmartSpend Reminders',
    importance: Notifications.AndroidImportance.HIGH,
    vibrationPattern: [0, 200, 120, 200],
    lightColor: '#0f766e',
  });

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'SmartSpend Daily Reminder',
      body: 'Log today\'s expenses and check your budget progress.',
    },
    trigger: {
      hour,
      minute,
      repeats: true,
      channelId: 'smartspend-reminders',
    },
  });

  return notificationId;
}

export async function cancelDailyReminder() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
