import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const NOTIFICATION_INTERVAL = 15 * 60 * 1000; // 15 minutes in milliseconds

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!Capacitor.isNativePlatform()) {
    console.log('Not on native platform, skipping notification permission');
    return false;
  }

  try {
    const result = await LocalNotifications.requestPermissions();
    return result.display === 'granted';
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return false;
  }
};

export const scheduleRepeatingNotification = async (): Promise<void> => {
  if (!Capacitor.isNativePlatform()) {
    console.log('Not on native platform, skipping notification scheduling');
    return;
  }

  try {
    // Cancel any existing notifications
    await LocalNotifications.cancel({ notifications: [{ id: 1 }] });

    // Schedule repeating notification
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1,
          title: '15 Minutes',
          body: 'Time to log your activity',
          schedule: {
            repeats: true,
            every: 'minute',
            count: 900, // Approximate 15 minutes
          },
          sound: undefined,
          smallIcon: 'ic_stat_icon_config_sample',
        },
      ],
    });

    console.log('Notification scheduled');
  } catch (error) {
    console.error('Error scheduling notification:', error);
  }
};

export const cancelAllNotifications = async (): Promise<void> => {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
    console.log('Notifications cancelled');
  } catch (error) {
    console.error('Error cancelling notifications:', error);
  }
};

export const checkNotificationStatus = async (): Promise<boolean> => {
  if (!Capacitor.isNativePlatform()) {
    return false;
  }

  try {
    const pending = await LocalNotifications.getPending();
    return pending.notifications.length > 0;
  } catch (error) {
    console.error('Error checking notification status:', error);
    return false;
  }
};
