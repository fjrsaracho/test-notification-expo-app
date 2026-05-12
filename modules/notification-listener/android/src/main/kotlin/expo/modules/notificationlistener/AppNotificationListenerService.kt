package expo.modules.notificationlistener

import android.os.Handler
import android.os.Looper
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification

/**
 * Android NotificationListenerService implementation.
 * This service is bound by the Android OS when the user grants notification access permission.
 * It intercepts all system notifications and forwards them via the companion object listener.
 */
class AppNotificationListenerService : NotificationListenerService() {

    companion object {
        /** Singleton instance available once the service is connected. */
        var instance: AppNotificationListenerService? = null

        /** Callback invoked when a new notification is posted. Set by the Expo module. */
        var onNotificationPosted: ((Map<String, Any?>) -> Unit)? = null

        /** Callback invoked when a notification is removed. Set by the Expo module. */
        var onNotificationRemoved: ((Map<String, Any?>) -> Unit)? = null

        /** Callback invoked once when the service is bound by the OS. Set by the Expo module. */
        var onListenerConnected: (() -> Unit)? = null

        private val mainHandler = Handler(Looper.getMainLooper())
    }

    override fun onListenerConnected() {
        super.onListenerConnected()
        instance = this
        mainHandler.post {
            onListenerConnected?.invoke()
        }
    }

    override fun onListenerDisconnected() {
        super.onListenerDisconnected()
        instance = null
    }

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val data = buildNotificationData(sbn)
        mainHandler.post {
            onNotificationPosted?.invoke(data)
        }
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification) {
        val data = buildNotificationData(sbn)
        mainHandler.post {
            onNotificationRemoved?.invoke(data)
        }
    }

    private fun buildNotificationData(sbn: StatusBarNotification): Map<String, Any?> {
        val extras = sbn.notification.extras
        return mapOf(
            "id" to sbn.key,
            "packageName" to sbn.packageName,
            "postTime" to sbn.postTime,
            "title" to extras.getString("android.title"),
            "text" to extras.getCharSequence("android.text")?.toString(),
            "subText" to extras.getCharSequence("android.subText")?.toString(),
            "bigText" to extras.getCharSequence("android.bigText")?.toString(),
            "ongoing" to sbn.isOngoing,
            "groupKey" to (sbn.groupKey ?: ""),
            "notificationId" to sbn.id
        )
    }

    /**
     * Returns a snapshot of all currently active (visible) notifications.
     */
    fun getActiveNotificationsSnapshot(): List<Map<String, Any?>> {
        return try {
            activeNotifications?.map { buildNotificationData(it) } ?: emptyList()
        } catch (e: Exception) {
            emptyList()
        }
    }
}
