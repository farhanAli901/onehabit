import Constants, { ExecutionEnvironment } from 'expo-constants';

// We use dynamic require for expo-notifications to avoid crashes in Expo Go SDK 53+
// where push notification side-effects are disabled. 
// Local notifications still work, but the package emits a hard error if not handled.

let Notifications: any;
const isExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

try {
    Notifications = require('expo-notifications');

    // Configure notification behavior if we have the package
    if (Notifications && Notifications.setNotificationHandler) {
        Notifications.setNotificationHandler({
            handleNotification: async () => ({
                shouldShowAlert: true,
                shouldPlaySound: true,
                shouldSetBadge: true,
            }),
        });
    }
} catch (e) {
    console.warn("Notifications could not be initialized. Reminders may not work in this environment.");
}

export const requestNotificationPermissions = async () => {
    if (!Notifications) return false;
    try {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;
        if (existingStatus !== 'granted') {
            const { status } = await Notifications.requestPermissionsAsync();
            finalStatus = status;
        }
        return finalStatus === 'granted';
    } catch (e) {
        console.error("Error requesting notifications permissions", e);
        return false;
    }
};

export const scheduleDailyReminder = async (habitId: string, habitName: string, time: string) => {
    if (!Notifications) return;
    try {
        const [hours, minutes] = time.split(':').map(Number);
        const identifier = `reminder-${habitId}`;
        await Notifications.cancelScheduledNotificationAsync(identifier);

        await Notifications.scheduleNotificationAsync({
            identifier,
            content: {
                title: `Time for ${habitName}! ⏰`,
                body: "Don't forget to check in and keep your streak alive!",
                sound: true,
                data: { habitId },
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DAILY,
                hour: hours,
                minute: minutes,
            },
        });
    } catch (e) {
        console.error("Error scheduling reminder", e);
    }
};

export const scheduleStreakWarning = async (habitId: string, habitName: string) => {
    if (!Notifications || isExpoGo) return; // Warnings might be too noisy in debug? Or just avoid in Expo Go
    try {
        const identifier = `warning-${habitId}`;
        await Notifications.cancelScheduledNotificationAsync(identifier);

        await Notifications.scheduleNotificationAsync({
            identifier,
            content: {
                title: "Streak Warning! ⚠️",
                body: `You haven't checked in for "${habitName}" yet. Do it now to save your progress!`,
                sound: true,
                priority: Notifications.AndroidNotificationPriority.HIGH,
                data: { habitId },
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DAILY,
                hour: 20, // 8 PM
                minute: 0,
            },
        });
    } catch (e) {
        console.error("Error scheduling warning", e);
    }
};

export const cancelHabitNotifications = async (habitId: string) => {
    if (!Notifications) return;
    try {
        await Notifications.cancelScheduledNotificationAsync(`reminder-${habitId}`);
        await Notifications.cancelScheduledNotificationAsync(`warning-${habitId}`);
    } catch (e) {
        console.error("Error canceling notifications", e);
    }
};
