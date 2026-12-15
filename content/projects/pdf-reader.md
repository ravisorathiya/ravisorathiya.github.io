---
title: "PDF Reader - PDF Converter"
type: "Productivity"
status: live
featured: true
order: 10
icon: /images/apps/pdf-reader.webp
playPackage: com.pdfmaker.imagetopdf.converter
developer: "Amy App Studio"
developerUrl: https://play.google.com/store/apps/developer?id=Amy+App+Studio
summary: "All-in-one PDF reader, scanner and converter: read, sign, convert, merge and lock your documents."
features:
  - "Fast PDF reader and document viewer with a file manager for all your documents"
  - "Annotate: highlight, underline and freehand drawing"
  - "Sign documents with a drawn e-signature"
  - "Convert image to PDF, Word / Excel / Text to PDF, and PDF to long image"
  - "Merge multiple PDFs into one document"
  - "Camera document scanner, plus an ID card scanner (both sides on one page)"
  - "Lock PDFs with a password"
  - "Dark and light mode"
highlights:
  - "pdf.js running inside a WebView, bridged to Kotlin with custom JS patches"
  - "~15 Clean Architecture modules with hand-written dependency injection"
  - "OpenCV + LiteRT for on-device document detection, CameraX capture"
  - "PDFBox-Android and Apache POI for document processing"
  - "Latest toolchain: AGP 9, Kotlin 2.4, Compose BOM 2026, targetSdk 37"
tags:
  - "Kotlin"
  - "Jetpack Compose"
  - "pdf.js"
  - "PDFBox"
  - "OpenCV"
  - "LiteRT"
  - "CameraX"
  - "Room"
  - "WorkManager"
  - "Clean Architecture"
screenshots:
  - src: /images/apps/pdf-reader/1.webp
    alt: "PDF Reader - PDF Converter screenshot 1"
    width: 720
    height: 431
  - src: /images/apps/pdf-reader/2.webp
    alt: "PDF Reader - PDF Converter screenshot 2"
    width: 654
    height: 1280
  - src: /images/apps/pdf-reader/3.webp
    alt: "PDF Reader - PDF Converter screenshot 3"
    width: 654
    height: 1280
  - src: /images/apps/pdf-reader/4.webp
    alt: "PDF Reader - PDF Converter screenshot 4"
    width: 654
    height: 1280
  - src: /images/apps/pdf-reader/5.webp
    alt: "PDF Reader - PDF Converter screenshot 5"
    width: 654
    height: 1280
  - src: /images/apps/pdf-reader/6.webp
    alt: "PDF Reader - PDF Converter screenshot 6"
    width: 654
    height: 1280
---

## Overview

An all-in-one PDF app for Android: a reader and file manager for every document on the device, plus tools to annotate and sign PDFs, convert images and office files to PDF, merge files, scan paper documents and ID cards with the camera, and protect PDFs with a password. Published on Google Play as **PDF Reader - PDF Converter**.

## How it works

Rendering and annotation run on **pdf.js inside an Android WebView**, bridged to Kotlin. Compose UI drives the editor modes, and custom JavaScript patches on top of the pdf.js wrapper handle stamps and flattening on save.

- **Signatures**: drawn on a Compose signature pad (undo, width, colour), then placed as a stamp you can move, scale and rotate before it's flattened into the page.
- **Document tools**: PDFBox-Android handles merging and password protection; Apache POI reads Word files for conversion to PDF.
- **Scanner**: CameraX capture with OpenCV and LiteRT for on-device edge detection, then crop and filters before building the PDF.

## Architecture

Around 15 Clean Architecture modules with hand-written dependency injection (no Hilt), State/Action/Event screens, and a bleeding-edge toolchain (AGP 9, Kotlin 2.4 with context parameters, Compose BOM 2026, targetSdk 37).
