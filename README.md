# Notification Listener — Android Demo

A personal experiment built with **Expo (React Native)** to explore reading and emitting system notifications on Android.

## Preview

<p align="center">
  <img src="preview.jpeg" width="45%" alt="Preview 1" />
  &nbsp;&nbsp;
  <img src="preview1.jpeg" width="45%" alt="Preview 2" />
</p>

---

## Motivation

The real question behind this project was: **if an app gains notification access on your Android device, how much of your private conversations can it actually reconstruct?**

Android's `NotificationListenerService` is a legitimate permission used by apps like launchers, smartwatch companions, and focus tools. But it also means that any app granted that permission can silently read the full text of every notification you receive — including messages from WhatsApp, Telegram, Signal, and other messaging apps — as long as those apps show message content in the notification tray.

This demo intercepts real notifications and logs them in a history feed. The conclusion is clear: **if you leave message previews enabled in your messaging apps, any app with notification access can read your conversations in full**, message by message, and reconstruct entire threads over time.

The practical takeaway: **disable notification previews** in your messaging apps (WhatsApp, Telegram, etc.) so that notifications only show "New message" instead of the actual content. This makes the intercepted data useless.

> This project was developed with the assistance of AI (GitHub Copilot) as an exercise to evaluate how far AI tooling can take you when building a non-trivial native feature from scratch.

---

## Important: privacy & limitations

**This app is purely educational. No data leaves your device — ever.**

- All notification data is stored **in memory only** while the app is open. Nothing is written to disk, no database, no file storage.
- There are **no network calls** of any kind. No server, no analytics, no telemetry.
- The app has **no background service**. It only reads notifications while it is open and in the foreground. As soon as you close the app, listening stops and all stored data is gone.
- The `NotificationListenerService` permission is a standard Android mechanism. It is used here only to display notification content on screen within the app itself.

Your notification data never leaves your phone.

---

## What it does

- Listens to **all system notifications** in real time via a custom Android `NotificationListenerService` (foreground only — no background processing)
- Splits notifications into two views: **Active** (currently in the tray) and **History** (append-only log, cleared on app close)
- Lets you **emit fake ChatApp-style test notifications** with a button
- Expandable notification cards showing package name, IDs, group key, and other metadata
- Filter controls: hide persistent notifications, hide unwanted summary messages

---

## Requirements

- Android device or emulator (API 21+)
- Node.js 18+
- Java (OpenJDK 17 or 21 recommended)
- Android SDK with platform-tools in `PATH`

---

## Running on Android

```bash
# Install dependencies
npm install

# Build and install on a connected Android device
export JAVA_HOME=/path/to/your/jdk
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$PATH"

npx expo run:android
```

On first launch, the app will ask you to grant **Notification Access** in system settings. This is required for the listener to work.

> If you change native code or dependencies, run `npx expo prebuild --platform android --clean` before `npx expo run:android`.

---

## License

Do whatever you want with this code. No restrictions.
