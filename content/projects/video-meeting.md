---
title: "Meeting - Video Meeting"
type: "Productivity"
status: live
featured: false
order: 130
icon: /images/apps/video-meeting.webp
playPackage: com.onlinemeeting.zoummeetingvideoconfrance
developer: "Escape Lab"
developerUrl: https://play.google.com/store/apps/developer?id=Escape+Lab
summary: "Create or join video meetings with chat, reactions, tile view and picture-in-picture."
features:
  - "Create a meeting or join one with a code or link"
  - "Share an invite link to the meeting"
  - "Video and audio calls, with an audio-only mode"
  - "Chat, raise hand and reactions"
  - "Tile view, participant list and speaker stats"
  - "Meeting password and lobby"
  - "Picture-in-picture while using other apps"
  - "Quick-access notification to start a meeting"
  - "12 languages"
highlights:
  - "Jitsi Meet SDK pointed at a self-hosted Jitsi server"
  - "Meeting API requests encrypted with AES-GCM in an OkHttp interceptor"
  - "Firebase App Check (Play Integrity) token on each request"
  - "Verified App Links route meeting URLs straight into a call"
  - "API credentials kept in a native (JNI/C++) library"
tags:
  - "Java"
  - "Kotlin"
  - "XML Views"
  - "Jitsi Meet SDK"
  - "WebRTC"
  - "OkHttp"
  - "CameraX"
  - "Play Integrity"
  - "Firebase"
  - "AdMob"
screenshots:
  - src: /images/apps/video-meeting/1.webp
    alt: "Meeting - Video Meeting screenshot 1"
    width: 720
    height: 1280
  - src: /images/apps/video-meeting/2.webp
    alt: "Meeting - Video Meeting screenshot 2"
    width: 720
    height: 1280
  - src: /images/apps/video-meeting/3.webp
    alt: "Meeting - Video Meeting screenshot 3"
    width: 720
    height: 1280
  - src: /images/apps/video-meeting/4.webp
    alt: "Meeting - Video Meeting screenshot 4"
    width: 720
    height: 1280
  - src: /images/apps/video-meeting/5.webp
    alt: "Meeting - Video Meeting screenshot 5"
    width: 720
    height: 1280
  - src: /images/apps/video-meeting/6.webp
    alt: "Meeting - Video Meeting screenshot 6"
    width: 720
    height: 1280
---

## Overview

A video-meeting app for Android, published on Google Play as **Meeting - Video Meeting**. You can start a meeting, share its link, or join one with a code or link. The call screen supports chat, reactions, tile view, a lobby and picture-in-picture.

## How it works

- **Meetings.** Creating or joining a meeting first calls the app's meeting API. That returns the room to open. The call then runs inside the **Jitsi Meet SDK**, connected to a self-hosted Jitsi server (no JaaS account or JWT).
- **Call screen.** The SDK is configured with feature flags: Jitsi's own welcome and pre-join pages are skipped (the app has its own pre-join screen), and chat, raise hand, reactions, tile view, participants, speaker stats, meeting password, lobby and picture-in-picture are turned on. Recording, live streaming and screen sharing are turned off. Bigger meetings start new participants muted after a set number of people join.
- **Secure API calls.** An OkHttp interceptor encrypts each request body with AES-GCM (key derived with scrypt, a fresh 12-byte nonce for each request) and signs it with HMAC-SHA256. A Firebase App Check token, backed by Play Integrity, is cached and attached to each request.
- **Links.** A deep-link router activity with a verified (`autoVerify`) App Link opens shared meeting URLs directly in the app.
- **Quick access.** A sticky "Quick Access" notification is posted directly through `NotificationManager` (no foreground service). It is re-posted after a reboot or when it is swiped away.
- **Pre-join screen.** A CameraX preview lets you check your camera and choose whether to join with the mic and camera on or off.

## Architecture

- **Code:** a mixed Java + Kotlin codebase with XML Views. Meeting logic sits in a few focused objects: `JitsiMeetingService` (API calls), `JitsiConfig` (conference options and feature flags) and `MeetingRuntimeState` (active-meeting and picture-in-picture state).
- **Native code:** a small C++ library behind JNI holds the API credentials, so they are not plain strings in the APK.
- **Platform services:** Firebase (Analytics, Crashlytics, Messaging, Remote Config, Performance, App Check), in-app updates and reviews, and AdMob with mediation.
- **Languages:** 12 locales, chosen in the app at first launch.
