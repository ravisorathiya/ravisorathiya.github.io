---
title: "Video Meeting App"
type: "Productivity"
status: in-progress
featured: false
order: 5
icon: /images/apps/video-meeting-app.webp
summary: "A video meeting app I'm building now, on a layered, modular Clean Architecture base in Kotlin."
features:
  - "Meeting preferences: your display name, and mic and camera on or off at join"
  - "Join options: pre-join screen, audio-only, mirrored self-view, show / hide self-view"
  - "Video quality picker: Auto, Data saver (360p) or HD (720p)"
  - "Picture-in-picture switch, ready for the call screen"
  - "Animated brand logo: the speaker nods, the lens blinks like a shutter"
  - "Language picker on first launch, light / dark / system theme"
highlights:
  - "Layered core modules: platform → integration → foundation, dependencies only point down"
  - "Separate :domain and :data layers; screens live in :feature modules"
  - "The app depends on one module (:core:platform:bootstrap), which re-exports the rest"
  - "One Bootstrap init chain: theme → analytics → animations → ads → Play Store"
  - "State / Action / ViewModel screens on shared BaseActivity and BaseViewModel"
  - "Scaffolded with kotlin-artisan, my open-source Android CLI"
tags:
  - "Kotlin"
  - "Clean Architecture"
  - "XML Views"
  - "Coroutines"
  - "Firebase"
  - "OkHttp"
  - "Retrofit"
  - "AdMob"
---

## Overview

The app I'm building right now: a video meeting app for Android, written in Kotlin and built from day one on a strict, modular **Clean Architecture** base. The meeting preferences and the first screens are in place, and the call experience is being built on top of them.

## How it works

- **Meeting preferences:** Settings holds the meeting name (edited in a bottom sheet with the keyboard already up), mic and camera on or off at join, a pre-join screen, audio-only, a mirrored self-view and whether to show it, and picture-in-picture. Audio-only always wins over the camera switch, so the self-view never shows video that won't be sent.
- **Video quality:** a bottom sheet with Auto, Data saver (360p) and HD (720p). A tap only marks a row; OK applies it, and nothing changes if the choice is the same.
- **Brand in motion:** the logo (a camera with two people in the call) is drawn live on a frame-clock view. The speaker nods with the voice, the listener breathes, the lens blinks like a shutter, and a camera flash marks the moment of connecting. With animations off it falls back to the plain drawable.
- **Start-up:** splash → language picker on first launch → main screen, with Google Play in-app updates and review prompts, plus a force-update dialog that Remote Config can switch on.

## Architecture

```
:app ──► :core:platform:bootstrap        (one dependency; it re-exports the rest)

platform     base (BaseActivity, BaseViewModel, ScreenConfig, AppLocale) · bootstrap (the init chain)
   ▼
integration  firebase (events, logs, Crashlytics, Remote Config) · ads · playstore (update, review)
   ▼
foundation   common · prefs · theme · anim · network (Retrofit + OkHttp)

:domain · :data · :feature:*
```

A module may use only its own layer or the ones below it, and `:app` never reaches into `:core` directly. Every screen follows the same State / Action / ViewModel pattern on shared base classes. Colours come from one palette exposed as theme attributes, so light and dark mode and a rebrand are a single change.

The project was scaffolded with [kotlin-artisan](/open-source/kotlin-artisan), my open-source CLI. It generates the modules, screens and features, and keeps a per-feature plan and bug log in an `:ai` notes workspace.

## Status

In active development. The base, settings and brand are in place; the meeting and call screens are next.
