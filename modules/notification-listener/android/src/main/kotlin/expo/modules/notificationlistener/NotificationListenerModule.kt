package expo.modules.notificationlistener

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.provider.Settings
import android.text.TextUtils
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/**
 * Expo Module that bridges the Android NotificationListenerService with JavaScript.
 *
 * Exposed API:
 * - isPermissionGranted(): Boolean  — checks if Notification Access is enabled
 * - openPermissionSettings(): void  — opens the system Notification Access settings screen
 * - getActiveNotifications(): Array — returns currently visible notifications (if service is bound)
 * - Events: "onNotificationPosted", "onNotificationRemoved"
 */
class NotificationListenerModule : Module() {

    private val context: Context
        get() = appContext.reactContext ?: throw IllegalStateException("React context is null")

    override fun definition() = ModuleDefinition {

        Name("NotificationListener")

        Events("onNotificationPosted", "onNotificationRemoved", "onListenerConnected")

        /**
         * Returns true if the user has granted Notification Listener access for this app.
         */
        Function("isPermissionGranted") {
            isNotificationServiceEnabled(context)
        }

        /**
         * Opens the system settings screen where the user can grant Notification Access.
         */
        Function("openPermissionSettings") {
            val intent = Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK
            }
            context.startActivity(intent)
        }

        /**
         * Returns all currently active (visible) notifications at the time of the call.
         * Returns an empty list if the service is not yet bound.
         */
        Function("getActiveNotifications") {
            AppNotificationListenerService.instance?.getActiveNotificationsSnapshot() ?: emptyList<Map<String, Any?>>()
        }

        /**
         * Called by the JS event system when the first listener for an event is registered.
         * We wire up the native service callbacks here.
         */
        OnStartObserving {
            AppNotificationListenerService.onNotificationPosted = { data ->
                sendEvent("onNotificationPosted", data)
            }
            AppNotificationListenerService.onNotificationRemoved = { data ->
                sendEvent("onNotificationRemoved", data)
            }
            AppNotificationListenerService.onListenerConnected = {
                sendEvent("onListenerConnected", emptyMap<String, Any>())
            }
        }

        /**
         * Called when all JS listeners for events are removed.
         */
        OnStopObserving {
            AppNotificationListenerService.onNotificationPosted = null
            AppNotificationListenerService.onNotificationRemoved = null
            AppNotificationListenerService.onListenerConnected = null
        }
    }

    private fun isNotificationServiceEnabled(context: Context): Boolean {
        val packageName = context.packageName
        val enabledListeners = Settings.Secure.getString(
            context.contentResolver,
            "enabled_notification_listeners"
        )
        if (enabledListeners.isNullOrEmpty()) return false

        return enabledListeners.split(":").any { entry ->
            val component = ComponentName.unflattenFromString(entry)
            component != null && TextUtils.equals(packageName, component.packageName)
        }
    }
}
