import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const NOTIFICATION_INTERVAL = 15 * 60; // 15 minutes in seconds
const NOTIFICATION_ID = 1;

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
    // Cancel any existing notifications first
    await LocalNotifications.cancel({ notifications: [{ id: NOTIFICATION_ID }] });

    // Get current LOCAL time (Date object always uses device's local timezone)
    const now = new Date();
    const currentMinutes = now.getMinutes();
    const currentSeconds = now.getSeconds();
    
    console.log(`Current local time: ${now.toLocaleString()}`);
    console.log(`Current minutes: ${currentMinutes}, seconds: ${currentSeconds}`);
    
    // Calculate time until next 15-minute mark (0, 15, 30, 45)
    const minutesToNext15 = 15 - (currentMinutes % 15);
    const secondsToNext = (minutesToNext15 * 60) - currentSeconds;
    
    // Schedule first notification at the next 15-minute mark (in local time)
    const firstNotificationTime = new Date(now.getTime() + (secondsToNext * 1000));
    
    console.log(`Next 15-minute mark at: ${firstNotificationTime.toLocaleString()}`);

    // For iOS and Android, we need to schedule multiple notifications
    // iOS limits repeating notifications, so we schedule the next 96 (24 hours worth)
    // All times are in device's LOCAL timezone
    const notifications = [];
    for (let i = 0; i < 96; i++) {
      const notificationTime = new Date(firstNotificationTime.getTime() + (i * NOTIFICATION_INTERVAL * 1000));
      
      notifications.push({
        id: NOTIFICATION_ID + i,
        title: '15 Minutes',
        body: 'Time to log your activity',
        schedule: { at: notificationTime }, // LocalNotifications uses local time from Date object
        sound: undefined,
        attachments: undefined,
        actionTypeId: '',
        extra: null,
      });
    }

    await LocalNotifications.schedule({
      notifications,
    });

    console.log(`✓ Scheduled ${notifications.length} local notifications`);
    console.log(`✓ First notification: ${firstNotificationTime.toLocaleString()}`);
    console.log(`✓ Last notification: ${notifications[notifications.length - 1].schedule.at.toLocaleString()}`);
  } catch (error) {
    console.error('Error scheduling notification:', error);
    throw error;
  }
};

export const cancelAllNotifications = async (): Promise<void> => {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    // Cancel all notifications (0-95 for the daily schedule)
    const notificationsToCancel = [];
    for (let i = 0; i < 96; i++) {
      notificationsToCancel.push({ id: NOTIFICATION_ID + i });
    }
    
    await LocalNotifications.cancel({ notifications: notificationsToCancel });
    console.log('All notifications cancelled');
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
