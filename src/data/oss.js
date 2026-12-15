// Open-source tools (not apps, so they don't go through content/projects + projectSchema).
// Facts mirror the tool's own README, CHANGELOG, docs and `artisan list` (v0.26.0). Plain JS
// (no JSON import) so vite.config.js and scripts/og.mjs can import it in Node; the terminal
// demos live in artisan-demos.json.

const repo = 'https://github.com/ravisorathiya/kotlin-artisan'
const raw = 'https://raw.githubusercontent.com/ravisorathiya/kotlin-artisan/main'
const docs = 'https://ravisorathiya.github.io/kotlin-artisan/'

export const artisan = {
  slug: 'kotlin-artisan',
  path: '/open-source/kotlin-artisan',
  name: 'kotlin-artisan',
  version: '0.26.0',
  license: 'MIT',
  repo,
  docs,
  releases: `${repo}/releases`,
  tagline: 'Type a word. Your Android project does the rest.',
  lead: 'The artisan for Android developers.',
  summary:
    'What php artisan is to Laravel, built the Android way: a code generator in your terminal. One command writes a whole setup into your project (a module and its wiring), plus phone switches for QA and checks that keep the project honest.',
  requirements: 'Java 17+ and adb: Android Studio has both, and artisan setup puts them on your PATH',
  install: [
    { id: 'windows', label: 'Windows', shell: 'PowerShell', cmd: `irm ${raw}/install.ps1 | iex` },
    { id: 'unix', label: 'macOS / Linux', shell: 'sh', cmd: `curl -fsSL ${raw}/install.sh | sh` },
    { id: 'source', label: 'From source', shell: 'sh', cmd: `git clone ${repo} && cd kotlin-artisan\n./gradlew installDist` },
  ],
  // The three ideas behind it (home block + landing page).
  points: [
    {
      title: 'A whole app from one command',
      text: 'make:app turns an empty Android Studio project into a full app: 11 core modules by layer, Firebase, ads, Play update and review, a theme from one colour and 4 connected screens, wired and built.',
    },
    {
      title: 'Safe to run again',
      text: 'Re-run a generator after an update: it refreshes the files artisan owns and never touches yours. An edited file gets the update next to it as .new, and purge undo brings back what you removed.',
    },
    {
      title: 'Built for AI agents',
      text: 'install:skills teaches Claude Code, Codex and Cursor how the generated app works, and tables print as compact tab-separated rows when an agent runs it.',
    },
  ],
  // Why it's safe to depend on: counted from the repo (tests, CI matrix, releases, docs).
  proof: [
    { value: '166', label: 'unit tests, run on every push and pull request' },
    { value: '3', label: 'operating systems in CI: Windows, macOS and Linux' },
    { value: '33', label: 'releases on GitHub, from 0.1.0 to 0.26.0' },
    { value: '32', label: 'documentation pages, with a guide per generator' },
  ],
  reliability: [
    'CI builds, tests and smoke-runs the CLI on Windows, macOS and Linux for every change.',
    'Generators re-run cleanly: files artisan owns are refreshed, files you own are never touched.',
    'Older apps migrate themselves: 0.26.0 moves every AppSwitches value into the new config folder and rewrites the imports.',
    'purge shows everything first, stops if your code still uses it, and purge undo brings it back.',
    'Release builds get tested R8 rules, a signing key in one place and a guard that blocks test ads in a release.',
    'artisan tells you when a release is out, and asks "Update first?" before a generator, so you never generate with old templates.',
  ],
  useCases: [
    {
      icon: 'android',
      title: 'Start a new app',
      problem: 'Every new app starts with the same week of plumbing: modules, Firebase, ads, theme, splash, language, settings.',
      cmds: ['artisan make:app', 'artisan make:app --color "#2F6BEA" --multi'],
    },
    {
      icon: 'layers',
      title: 'Add features and screens',
      problem: 'A new screen means an Activity, ViewModel, State, Action, Event, layout, manifest entry, texts in every language and analytics events.',
      cmds: ['artisan make:feature editor', 'artisan make:feature gallery --layers', 'artisan make:screen preview'],
    },
    {
      icon: 'code',
      title: 'Add a setup to any project',
      problem: 'Firebase, every ad format, a network layer and a dozen languages, wired the same way in every app (it doesn’t have to come from make:app).',
      cmds: ['artisan make:firebase', 'artisan make:ads', 'artisan make:network', 'artisan make:lang de fr ja'],
    },
    {
      icon: 'download',
      title: 'Ship a release',
      problem: 'Version bumps, signing keys, R8 rules and build names scattered across files and machines.',
      cmds: ['artisan bump minor', 'artisan make:aab --release', 'artisan make:apk --release --install'],
    },
    {
      icon: 'check',
      title: 'QA on a real phone',
      problem: 'Dark mode, large fonts, permissions and a clean status bar for store screenshots mean digging through Settings every time.',
      cmds: ['artisan app:install', 'artisan app:dark on', 'artisan app:font 1.3', 'artisan app:reset-perms', 'artisan app:demo on', 'artisan app:shot'],
    },
    {
      icon: 'sparkle',
      title: 'Teach your AI agent',
      problem: 'Agents hand-write code the generators already write, and forget the project between sessions.',
      cmds: ['artisan install:skills', 'artisan make:ai', 'artisan plan:set editor building', 'artisan check:events'],
    },
  ],
  // From `artisan list` (v0.26.0), grouped by job.
  commandGroups: [
    {
      group: 'make:',
      blurb: 'Generators',
      commands: [
        ['make:app [--color] [--multi|--single]', 'A whole app on a fresh project: 11 core modules by layer, a theme from one colour, Splash, Language, Main and Settings, the :ai workspace, wired'],
        ['make:feature [name] [--layers]', 'A feature module (or package) with Activity, ViewModel, State, Action, Event and layout, wired with a route'],
        ['make:screen [name] [--module]', 'A screen in a module you pick, with its manifest entry'],
        ['make:firebase', 'Events, Crashlytics, Messaging, Remote Config (one BOM, latest versions), Timber and the Event Box'],
        ['make:ads', 'Banner, native, interstitial, app open, splash, exit sheet, GDPR and a More Apps fallback'],
        ['make:network', 'One OkHttp client, Retrofit per base URL, safeCall { } -> ApiResult: retries, no internet, no crash'],
        ['make:lang [codes...]', 'Every string in each language folder + the Android 13 locale config'],
        ['make:ai', 'The :ai agent workspace: README, workflow, events, skills, plans, assets'],
      ],
    },
    {
      group: 'release',
      blurb: 'Build & ship',
      commands: [
        ['make:apk [--release|--debug] [--install]', 'APK into the :ai release/ folder (signing key there too), then install it'],
        ['make:aab [--release|--debug]', 'Play Store bundle + a universal APK to install'],
        ['bump [patch|minor|major|code]', 'Raise versionName / versionCode and start the workflow folder'],
        ['make:bundle [feature] --since <tag>', 'Snapshot a feature into a re-apply bundle for another copy of the app'],
      ],
    },
    {
      group: 'app:',
      blurb: 'Phone QA',
      commands: [
        ['app:install', 'Build + install the debug APK and launch it'],
        ['app:logcat [tag]', 'Stream logcat: app, crashes, or a tag'],
        ['app:shot [name]', 'Phone screenshot -> notes assets'],
        ['app:record [name] [sec]', 'Screen recording -> notes assets (Enter stops)'],
        ['app:dark [on|off] · app:light', 'Dark / light theme'],
        ['app:font [scale]', 'Font size, e.g. 1.3'],
        ['app:rotate [land|port|auto]', 'Lock landscape / portrait, or auto'],
        ['app:lang [code]', 'Set the app language (Android 13+)'],
        ['app:text [text]', 'Type into the focused field on the phone'],
        ['app:open [url|deeplink]', 'Open a deep link / URL in the app'],
        ['app:grant · app:revoke [permission]', 'Grant or revoke one runtime permission'],
        ['app:reset-perms', 'Revoke every permission: test the first-run flow again'],
        ['app:clear', 'Wipe the app’s data (asks), then launch it fresh'],
        ['app:demo [on|off]', 'Clean status bar for store screenshots'],
        ['app:mirror', 'Show and control the phone on this computer (scrcpy)'],
        ['app:clean', 'gradlew clean (asks first)'],
      ],
    },
    {
      group: 'check:',
      blurb: 'Project health',
      commands: [
        ['check:strings [lang] [-v]', 'Missing/extra translations per module and language'],
        ['check:events', 'firebaseEvent calls in the code vs event.md, both ways'],
        ['check:staged', 'What the pre-commit hook checks'],
        ['check:links', 'Links in the notes that point to a missing file'],
        ['check:assets', 'Asset files nothing links to + links to missing assets'],
        ['hooks [install|uninstall|status]', 'Block commits with event.md or translations out of sync'],
      ],
    },
    {
      group: 'agents',
      blurb: 'AI agents & plans',
      commands: [
        ['install:skills [--agent claude|codex|cursor]', 'The project’s agent skills, for the modules it has'],
        ['make:plan [name]', 'A plan file in the :ai workspace'],
        ['plan:set [plan] [stage]', 'planned, building, installed, published, blocked: updates every plan table'],
        ['plan:sync', 'Rewrite the plan tables from the plan files'],
        ['make:version · make:phase · make:bug [--shot]', 'Versions, phases and bug lines (with a phone screenshot)'],
        ['list:verify · list:plans · list:todo', 'Device checklist, plan status, TODO / FIXME comments'],
        ['event:sheet · event:box', 'Rebuild the events sheet; update the Event Box library'],
      ],
    },
    {
      group: 'open:',
      blurb: 'The right console',
      commands: [
        ['open:firebase [page]', 'Firebase console: overview, crash, config, analytics'],
        ['open:play', 'Google Play Console'],
        ['open:admob', 'AdMob console'],
        ['open:app', 'App info screen on the phone'],
        ['open:studio', 'This project in Android Studio'],
        ['open:report', 'Latest Gradle test/build report'],
        ['open:folder [which]', 'A project folder: apk, bundle, assets, plan...'],
      ],
    },
    {
      group: 'more',
      blurb: 'Everything else',
      commands: [
        ['artisan · find [words]', 'Search every command as you type'],
        ['doctor', 'Check Java, SDK, adb, phone, git, notes, hooks'],
        ['setup', 'adb on PATH, JAVA_HOME and Tab completion'],
        ['stats', 'Code per module, biggest files, notes totals'],
        ['status · version', 'Phase table and open items · artisan and project versions'],
        ['purge [what] [--dry-run] · purge undo', 'Remove what artisan generated, safely, and bring it back'],
        ['completion · hotkeys', 'Tab completion for PowerShell, bash, zsh, fish · Ctrl+g hotkeys'],
        ['init', 'Write artisan.json with what it detected (your own commands go there)'],
        ['self:update', 'Update kotlin-artisan to the latest release'],
      ],
    },
  ],
  // The config folder (0.26.0): one file per concern, like Laravel's config/.
  configTree: [
    ['config/', ':core:foundation:config'],
    ['  app.kt', 'AppConfig: the two release flips'],
    ['  ads.kt', 'AdsConfig: app id, test units, loader'],
    ['  splash.kt', 'SplashConfig: ad wait, shortest show'],
    ['  language.kt', 'LanguageConfig: first launch, loader'],
    ['  anim.kt', 'AnimConfig: motion, speed, lists'],
    ['  gdpr.kt', 'GdprConfig: consent while testing'],
    ['  logging.kt', 'LoggingConfig: Timber, tags'],
    ['  firebase.kt', 'FirebaseConfig: Crashlytics, Remote'],
    ['  events.kt', 'EventsConfig: the event box'],
  ],
  configDiff: `object LanguageConfig {
    const val SHOW_FIRST_LAUNCH = true
-   val LOADER = LangLoader.RADAR
+   val LOADER = LangLoader.NONE
}`,
  // The :ai workspace (make:ai, and make:app writes it too).
  workspaceTree: [
    ['ai/src/main/java/ai/', 'never shipped'],
    ['  README.md', 'agent rules, start-here checklist'],
    ['  workflow/v_1_0_alpha/', 'overview + phase_N bug lists'],
    ['  plan/', 'plans + MASTER_OVERVIEW.md'],
    ['  event/event.md', 'every firebaseEvent call'],
    ['  event/event_sheet.xlsx', 'the same, for product and QA'],
    ['  skill/', 'ads, firebase, r8_keep, testing...'],
    ['  release/', 'apk/, aab/, signing key (git-ignored)'],
    ['  assets/', 'screenshots and recordings'],
  ],
  // Static terminal frames (public/images/oss/kotlin-artisan/*.svg), the same captures the tool's README uses.
  shots: [
    { src: '/images/oss/kotlin-artisan/app.svg', alt: 'artisan app: numbered picker of every phone command', width: 695, height: 436 },
    { src: '/images/oss/kotlin-artisan/strings.svg', alt: 'artisan check:strings: missing translations per module and language', width: 746, height: 296 },
    { src: '/images/oss/kotlin-artisan/doctor.svg', alt: 'artisan doctor: Java, SDK, adb, phone, git and notes checks', width: 846, height: 416 },
    { src: '/images/oss/kotlin-artisan/stats.svg', alt: 'artisan stats: Kotlin and Java lines per module', width: 704, height: 356 },
  ],
}

// Every open-source tool, for the /open-source index.
export const ossTools = [artisan]

// Extra pages for pre-rendering, the sitemap, the command palette and the search index.
export const ossPages = [
  {
    label: 'Open source',
    to: '/open-source',
    text: `open source github tools cli ${ossTools.map((t) => `${t.name} ${t.tagline}`).join(' ')}`,
  },
  {
    label: 'kotlin-artisan (open source CLI)',
    to: artisan.path,
    text: `${artisan.summary} ${artisan.commandGroups.flatMap((g) => g.commands.map((c) => c[0])).join(' ')} code generator make:app make:feature laravel artisan adb cli terminal command line open source ai agents claude code codex cursor`,
  },
]
