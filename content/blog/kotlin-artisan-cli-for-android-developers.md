---
title: "kotlin-artisan: the artisan for Android developers, from one script to a code generator"
description: "How my PowerShell script grew into kotlin-artisan 0.31: one command for an Android app or feature with passing tests, a dashboard, and prompts for AI agents."
date: 2026-10-16
updated: 2027-01-01
tags: ["Android", "Kotlin", "Open Source", "CLI", "Code Generation", "Developer Tools", "AI Agents"]
relatedProjects: ["video-meeting-app"]
draft: false
---

<script setup>
import ArtisanTerminal from '/src/components/oss/ArtisanTerminal.vue'
import InstallTabs from '/src/components/oss/InstallTabs.vue'
</script>

Laravel developers type `php artisan make:controller` and get on with their day. Android developers start every new app by rebuilding the same week of plumbing: modules, Firebase, ads, a theme, a splash, a language screen, settings, release signing. Then they copy it into the next app, and the copies drift.

So I built **[kotlin-artisan](/open-source/kotlin-artisan)**: **the artisan for Android developers**. It's open source (MIT), written in Kotlin, and runs on Windows, macOS and Linux. Version 0.31.0 is a very different tool from the 0.2.0 I first wrote about here, so this article has been updated for it.

<ArtisanTerminal :only="['make', 'test', 'prompt', 'cases']" compact />

*That terminal replays real output from v0.31.0, captured on a scratch copy of my [video meeting app](/projects/video-meeting-app), which itself was made by `artisan make:app`. Package paths are shortened.*

## Where it came from

It started as a PowerShell script that lived in one project. It switched the phone theme, pulled screenshots into my notes folder, and counted missing translations. Every new project got a copy, and every copy drifted.

The first kotlin-artisan (0.2.0) was a Kotlin rewrite of that script: phone switches and checks, one word each. It was useful, but the real time sink wasn't typing adb commands. It was **writing the same setup into every new app**. So artisan became what `php artisan` really is: a code generator.

## One command, a whole app

Create an "Empty Views Activity" project in Android Studio, then:

```sh
artisan make:app          # asks for one brand colour, then one module or many
```

You get a `:config` module with every switch, 12 core modules by layer (foundation, integration, platform), Firebase, ads, Play update and review, a theme for light and dark generated from that one colour, 4 connected screens (Splash, Language, Main, Settings), a one-line `App.kt`, and the `:ai` workspace. It ends with a build and its own tests, green before you wrote a line.

```
:app ──► :core:platform:bootstrap        (the app depends on this one module only)

platform     base (BaseActivity, BaseViewModel) · pipeline (screen behaviours)
             bootstrap (the one init chain) · testing (ScreenRule)
   ▼
integration  firebase · ads · playstore
   ▼
foundation   common · prefs · theme · anim · network
```

A module uses only its own layer or the ones below it. My [video meeting app](/projects/video-meeting-app) is built on exactly this base.

## Features and screens, wired

```sh
artisan make:feature editor            # :feature:editor, wired in with a route
artisan make:feature gallery --layers  # :presentation, :domain and :data side by side
artisan make:screen preview            # one screen in the module you pick
```

The terminal above shows a real `make:feature gallery --layers`: 39 files created or changed. That's three modules, an Activity, ViewModel, State, Action and Event, the layout, the texts in all 12 language folders, a repository with a fake one for tests, the route, and 5 analytics events in `event.md`. Any module can now open it:

```kotlin
open(Routes.GALLERY)
```

Generated ViewModels load their own data the first time the screen shows (`onStart()`), not again after a rotation, and a `ViewModelConfig` changes that in one line when a screen needs something else.

Every screen of the app is one line in `navigation/routes.kt`, like Laravel's `routes/web.php`. A route can say what it needs, and a screen that stays shut logs why instead of crashing:

```kotlin
Routes.EDITOR opens EditorActivity::class needs "id"
```

## The code comes with tests

Since 0.30.0, what artisan writes arrives **with tests that pass**. They run on your computer, with no phone, and a test reads like what the user does:

```kotlin
@Test
fun `a failed load can be tried again`() = screen.test {
    repo.fails = true
    start()
    repo.fails = false
    send(EditorAction.Refresh)
    assertThat(state.error).isNull()
}
```

`artisan test` names every one, grouped by feature, and explains what failed: the expected value, the real one, and the line. A release build runs them first and stops when one fails.

## Add a setup to any project

Not every project starts from `make:app`, so each piece is its own generator too:

| Command | What it writes |
|---|---|
| `make:firebase` | Events, Crashlytics, Performance, Remote Config from one-line keys, logging, the Event Box |
| `make:ads` | Banner, native, interstitial, app open, splash, exit sheet, GDPR, a More Apps fallback. One line per placement |
| `make:network` | Retrofit + OkHttp; `safeCall { }` never throws, retries, and knows "no internet" |
| `make:database` | Room: an entity and a DAO per table. Run it again for new tables, with their migration |
| `make:lang` | Every string in 11 languages (or the ones you name) and the Android 13 locale config |

## Every switch in one folder

The app's switches live in `:config`, right next to `:app`, one file per concern, like Laravel's `config/`: `app.kt` for the two release flips, `ads.kt`, `splash.kt`, `language.kt`, `features.kt` for feature flags, and more. Change one line and build:

```kotlin
object LanguageConfig {
    const val SHOW_FIRST_LAUNCH = true
    val LOADER = LangLoader.NONE   // no radar while the language ad loads
}
```

Gradle reads the same files, so a release build warns when test ads are still on and names the switch to fix (`LIVE_ADS`). `artisan check:health` lists it too, before you build.

## See your whole app

You come back to an app after a month, and the questions are simple. What screens are there? Where do the ads show? Can this go to the Play Store?

```sh
artisan app:dashboard     # the whole app on one page in your browser
artisan check:health      # everything to fix, the worst first
```

![The dashboard of a demo app: a map of its screens with arrows between them](/images/oss/kotlin-artisan/dashboard.webp)

It opens on a map of your screens and the taps between them. Then comes a panel for each part: health, modules, ads, events, languages, config and routes. Each issue has a **?** that plays the fix in an editor, with your own code. There's no server, just a file that git ignores. You can [try it on a demo app](https://ravisorathiya.github.io/kotlin-artisan/demo/dashboard/) in the browser.

## Safe to run again

A generator you only run once is a template. A generator you can **run again** is a tool. That's the rule I care about most:

- Re-run a generator after an artisan update: it refreshes the files artisan owns and **never touches the files your app owns**. A file you edited gets the new version next to it as `.new`.
- `artisan project:update` moves a whole project to the new artisan in one go and lists what's left to do by hand. `--dry-run` shows it first.
- `artisan purge <name>` takes a setup out again. It shows everything first, stops if your code still uses it, and `artisan purge undo` brings it back.
- artisan tells you when a release is out and asks "Update first?" before a generator, so you never generate with old templates.

It's also tested like a tool you depend on: 295 unit tests, and CI that builds, tests and smoke-runs the CLI on Windows, macOS and Linux for every change.

## Ship a release

```sh
artisan bump minor
artisan make:aab --release   # the Play bundle, plus a universal APK to install
```

Builds land in the `:ai` workspace's `release/` folder with your name, the app, the version and the date in the file name. The signing key and its passwords sit in the same folder (git-ignored), and release builds get R8 rules that were tested on a phone, plus an obfuscation dictionary.

## Built for AI agents

I build with coding agents every day (more in [how I shaped AI to fit my workflow](/blog/how-i-use-ai-android-development-workflow)), so artisan is built for them as much as for people:

```sh
artisan install:skills    # skills for Claude Code, Codex and Cursor
artisan prompt gallery "show my photos in a grid"
```

**A command builds it. A prompt hands it over. A skill does it your way. A check proves it.** Each one names the next.

`install:skills` writes one skill per area the project has: placing an ad, adding a screen, Firebase keys, logging, permissions, `@Keep` for reflection, a release build, ViewModel tests. One `artisan` skill tells the agent **which generator to run instead of hand-writing the code**. Generators keep the skills current.

`artisan prompt` copies what the agent needs for one job: the screen's files, its open issues, the skills to read and the checks to run. `artisan prompt tests` does the same for a failed test, and `artisan prompt all` for everything `check:health` found.

A new app also gets **207 edge cases** in 15 areas, such as search, offline, permissions and ads. The agent looks up the ones that fit before it builds a screen. `artisan make:cases phone_call` adds 31 more for apps that make or block calls.

When an agent runs artisan, tables print as compact tab-separated rows instead of boxes: about half the size, never truncated. `--json` on every `list:` and `check:` command gives it one JSON document.

## Still one word for the daily chores

The phone switches from 0.2.0 are still there, and there are more of them:

```sh
artisan app:install        # build + install + launch the debug app
artisan app:dark on        # dark theme
artisan app:font 1.3       # larger font
artisan app:reset-perms    # test the first-run permission flow again
artisan app:demo on        # clean status bar for store screenshots
artisan check:strings      # missing translations, per module and language
artisan check:events       # analytics events in code vs. event.md
```

`artisan hooks install` turns the two checks into a pre-commit hook. Leave out any argument and artisan asks or shows a picker, and plain `artisan` searches every command as you type.

## Try it

You need Java 17+ and, for the phone commands, `adb`. Android Studio has both, and `artisan setup` puts them on your PATH.

<InstallTabs />

Then run `artisan doctor` in any Android project, or `artisan make:app` on a fresh one. Every command has a guide in the [documentation](https://ravisorathiya.github.io/kotlin-artisan/).

## Takeaways

- **Generate setups, not snippets.** The time goes into wiring a module into the app, not into writing one class.
- **Make generators safe to re-run.** Owning some files and never touching the rest is what lets a generator keep improving your app after day one.
- **Ship the tests with the code.** A test that is already there and green gets kept. One you have to set up gets skipped.
- **Write for agents too.** Skills plus plain-text output turn an AI agent from a code writer into a generator caller.

The code is on [GitHub](https://github.com/ravisorathiya/kotlin-artisan). Ideas, issues and PRs are welcome, and a star helps other Android devs find it.
