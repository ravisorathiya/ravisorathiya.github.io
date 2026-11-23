---
title: "Gallery"
type: "Gallery & Media"
status: live
featured: false
order: 125
icon: /images/apps/gallery-lock.webp
playPackage: com.gallery.hidephotovideo.gallerylock
developer: "Photo Gallery - Photo Manager"
developerUrl: https://play.google.com/store/apps/developer?id=Photo+Gallery+-+Photo+Manager
summary: "A photo & video gallery with a PIN-locked private vault, a photo editor, slideshows and widgets."
features:
  - "Browse photos and videos by folder or as one media grid"
  - "Private vault: hide photos and videos behind a PIN"
  - "Security question to recover a forgotten PIN"
  - "Photo editor with crop and filters"
  - "Video player with playback speed control"
  - "Slideshow, favourites and set as wallpaper"
  - "Home-screen widget for a folder"
  - "Works as a photo/video picker for other apps"
  - "12 languages"
highlights:
  - "State / Action / Effect (MVI) screens on a shared BaseViewModel"
  - "One process-wide MediaStore ContentObserver exposed as a conflated, shared Flow"
  - "Room database (schema v10) caching folders, media, favourites and date-taken"
  - "GPUImage filters for the photo editor"
  - "Decoders for WebP, APNG, AVIF, JPEG XL, GIF and SVG"
  - "Multi-module build: commons, core:fileops, core:firebase, core:anim, core:utils"
tags:
  - "Kotlin"
  - "Java"
  - "XML Views"
  - "MVI"
  - "Room"
  - "Media3 ExoPlayer"
  - "GPUImage"
  - "Glide"
  - "Firebase"
  - "AdMob"
basedOn: "Fossify Gallery"
screenshots:
  - src: /images/apps/gallery-lock/1.webp
    alt: "Gallery screenshot 1"
    width: 720
    height: 1280
  - src: /images/apps/gallery-lock/2.webp
    alt: "Gallery screenshot 2"
    width: 720
    height: 1280
  - src: /images/apps/gallery-lock/3.webp
    alt: "Gallery screenshot 3"
    width: 720
    height: 1280
  - src: /images/apps/gallery-lock/4.webp
    alt: "Gallery screenshot 4"
    width: 720
    height: 1280
  - src: /images/apps/gallery-lock/5.webp
    alt: "Gallery screenshot 5"
    width: 720
    height: 1280
  - src: /images/apps/gallery-lock/6.webp
    alt: "Gallery screenshot 6"
    width: 720
    height: 1280
---

## Overview

A photo and video gallery for Android, published on Google Play as **Gallery**. It shows the device's media by folder or as one grid, plays videos, and edits photos. A **private vault** hides chosen photos and videos behind a PIN.

## How it works

- **Media library.** Folders and media are read from `MediaStore`. They are cached in a Room database (folders, media, favourites, widgets and date-taken tables, schema v10), so the grid opens without a full rescan.
- **Live updates.** A single `ContentObserver` watches images, videos and files for the whole process. Each change only does a non-blocking `trySend` into a `callbackFlow`. The flow is `conflate`d and shared with `shareIn`, so a burst of thousands of changes (a bulk delete, a camera burst) becomes one pending signal. Screens `debounce` it and rescan once.
- **Private vault.** Hiding a file copies it into the app's private storage and records it in a separate Room table. Unhiding restores each file to its original folder and rescans it with `MediaScannerConnection`. The vault opens with a PIN pad, and a security question resets a forgotten PIN.
- **Photo editor.** Crop, plus brightness, contrast, exposure, hue, saturation, sepia, grayscale, invert and vignette filters through GPUImage.
- **Viewer.** Zoomable images (subsampling for large photos), a video player with speed control, slideshows, and "set as wallpaper".
- **System integration.** The app answers `PICK` / `GET_CONTENT` (so other apps can use it as a picker) and `VIEW` / `EDIT` / `ATTACH_DATA` intents, and it provides a folder widget.

## Architecture

- **Screens:** every screen follows one State / Action / Effect flow. A screen sends `vm.onAction(...)`. The ViewModel runs work in `launchSafe { }` and updates an immutable `StateFlow`. One-shot events (toasts, navigation, dialogs) go through a `Channel`. Screens collect both only while `STARTED`.
- **Threading:** repositories switch to `Dispatchers.IO` for database, MediaStore and file work, and to `Dispatchers.Default` for sorting, grouping and diffing. Callers never switch threads. Background errors are caught and reported as Crashlytics non-fatals, and StrictMode flags main-thread disk access in debug builds.
- **Modules:** a shared `commons` UI and helpers module (from Fossify), plus `core:fileops`, `core:firebase`, `core:anim` and `core:utils`, and a macrobenchmark module.
- **Image formats:** Glide with extra decoders for animated WebP, APNG, AVIF, JPEG XL, GIF and SVG.
- **Platform services:** Firebase (Analytics, Crashlytics, Messaging, Remote Config, Performance), in-app updates and reviews, and AdMob.
- **Languages:** 12 locales.
