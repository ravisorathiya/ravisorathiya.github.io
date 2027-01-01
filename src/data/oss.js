// Open-source tools (not apps, so they don't go through content/projects + projectSchema).
// Facts mirror the tool's own README, CHANGELOG, docs and `artisan list` (v0.31.0). Plain JS
// (no JSON import) so vite.config.js and scripts/og.mjs can import it in Node; the terminal
// demos live in artisan-demos.json.

const repo = 'https://github.com/ravisorathiya/kotlin-artisan'
const raw = 'https://raw.githubusercontent.com/ravisorathiya/kotlin-artisan/main'
const docs = 'https://ravisorathiya.github.io/kotlin-artisan/'

export const artisan = {
  slug: 'kotlin-artisan',
  path: '/open-source/kotlin-artisan',
  name: 'kotlin-artisan',
  version: '0.31.0',
  license: 'MIT',
  repo,
  docs,
  demo: `${docs}demo/dashboard/`,
  releases: `${repo}/releases`,
  tagline: 'Type a word. Your Android project does the rest.',
  lead: 'The artisan for Android developers.',
  summary:
    'What php artisan is to Laravel, built the Android way: a code generator in your terminal. One command writes a whole setup into your project, with tests that pass. Then artisan shows you the app on one page, checks it before a release, and hands your AI agent a ready prompt.',
  requirements: 'Java 17+ and adb: Android Studio has both, and artisan setup puts them on your PATH',
  install: [
    { id: 'windows', label: 'Windows', shell: 'PowerShell', cmd: `irm ${raw}/install.ps1 | iex` },
    { id: 'unix', label: 'macOS / Linux', shell: 'sh', cmd: `curl -fsSL ${raw}/install.sh | sh` },
    { id: 'source', label: 'From source', shell: 'sh', cmd: `git clone ${repo} && cd kotlin-artisan\n./gradlew installDist` },
  ],
  // The ideas behind it (home block + landing page).
  points: [
    {
      title: 'A whole app, with its tests',
      text: 'make:app turns an empty Android Studio project into a full app: 12 core modules, Firebase, ads, a theme from one colour and 4 connected screens, with tests that run on your computer.',
    },
    {
      title: 'Your whole app on one page',
      text: 'app:dashboard draws a map of your screens, with modules, ads, events and languages. check:health lists everything to fix, the worst first.',
    },
    {
      title: 'Pairs with your AI agent',
      text: 'artisan prompt copies the files, skills and checks for a job, ready to paste into Claude Code, Codex or Cursor. Your agent also gets 207 edge cases to cover.',
    },
  ],
  // How a command, a prompt, a skill and a check connect (the README's line, with its own example).
  loop: [
    { title: 'A command builds it', cmd: 'artisan make:feature gallery', text: 'The screen, its route, texts, events and tests, wired in and empty.' },
    { title: 'A prompt hands it over', cmd: 'artisan prompt gallery "show my photos in a grid"', text: 'The screen’s files, open issues, skills and checks, copied for your agent.' },
    { title: 'A skill does it your way', cmd: 'artisan install:skills', text: 'Skills teach the agent how this app places an ad, adds a screen or reads a flag.' },
    { title: 'A check proves it', cmd: 'artisan test gallery', text: 'Every test by name, and the reason when one fails. check:health covers the rest.' },
  ],
  // The dashboard of the docs' demo app (PhotoCraft), images from the tool's own docs.
  dashboard: {
    shots: [
      { src: '/images/oss/kotlin-artisan/dashboard.webp', alt: 'The dashboard of a demo app: a map of its screens with arrows between them, and 4 things to fix before a release', width: 1424, height: 1100 },
      { src: '/images/oss/kotlin-artisan/dashboard-prompt.webp', alt: 'A dashboard issue turned into a prompt for an AI agent: the file, the line, the old and new code, and the check to run', width: 1440, height: 1000 },
    ],
    facts: [
      'A map of every screen and the taps between them, with the ads drawn where they show.',
      'Every issue has a ?: it plays the fix in an editor, with your own code.',
      'One button copies an issue as a prompt: file, line, old and new code, reason and check.',
      'No server: it’s a file in your project that git ignores.',
    ],
  },
  // Laravel idea -> what artisan writes (from the docs: philosophy, navigation, flags, container).
  laravel: [
    ['php artisan', 'artisan', 'One front door for every command'],
    ['routes/web.php', 'navigation/routes.kt', 'Every screen, and what it takes to open it'],
    ['Middleware', 'make:guard', 'A question asked before a screen opens'],
    ['Service container', 'Container + ServiceProvider', 'Dependencies by hand: no Hilt, no Koin'],
    ['config/', ':config', 'Every switch, one file per concern'],
    ['Pennant', 'config/features.kt', 'Feature flags, flipped on the phone or from Remote Config'],
  ],
  // One line per release, from the CHANGELOG (newest first).
  whatsNew: [
    { version: '0.31', title: 'Edge cases', text: '207 cases in every new app, more for your kind of app, ads that mirror in right-to-left languages, and --json on every list and check.' },
    { version: '0.30', title: 'Proven code', text: 'Generated code comes with passing tests. artisan test names every one, and a release build stops when one fails.' },
    { version: '0.29', title: 'A prompt for your agent', text: 'artisan prompt copies everything an agent needs for a screen, an issue or a failed check.' },
    { version: '0.28', title: 'See your whole app', text: 'The dashboard, check:health, and project:update to move a whole project to the new artisan.' },
    { version: '0.27', title: 'Laravel’s ideas in Kotlin', text: 'The container, routes.kt, guards, the Screen Pipeline, feature flags and make:database.' },
  ],
  // Why it's safe to depend on: counted from the repo at v0.31.0 (@Test functions, CI matrix, releases, docs pages).
  proof: [
    { value: '295', label: 'unit tests, run on every push and pull request' },
    { value: '3', label: 'operating systems in CI: Windows, macOS and Linux' },
    { value: '39', label: 'releases on GitHub, from 0.1.0 to 0.31.0' },
    { value: '61', label: 'documentation pages, with a guide per generator' },
  ],
  reliability: [
    'CI builds, tests and smoke-runs the CLI on Windows, macOS and Linux for every change.',
    'Generators re-run cleanly: files artisan owns are refreshed, files you own are never touched.',
    'The code it writes brings its own tests, and make:apk and make:aab stop a release when one fails.',
    'project:update moves a whole project to the new artisan and lists what is left to do by hand. --dry-run shows it first.',
    'purge shows everything first, stops if your code still uses it, and purge undo brings it back.',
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
      icon: 'search',
      title: 'See and fix the whole app',
      problem: 'You come back after a month, or it’s a teammate’s app. Which screens are there, where do the ads show, and can it go to the Play Store?',
      cmds: ['artisan app:dashboard', 'artisan check:health', 'artisan list:screens', 'artisan about'],
    },
    {
      icon: 'check',
      title: 'Prove it works',
      problem: 'Tests get skipped because the first one takes a day to set up. Here every screen comes with its own, and they need no phone.',
      cmds: ['artisan test', 'artisan test gallery', 'artisan prompt tests', 'artisan list:cases search'],
    },
    {
      icon: 'code',
      title: 'Add a setup to any project',
      problem: 'Firebase, every ad format, a network layer, a database and 11 languages, wired the same way in every app (it doesn’t have to come from make:app).',
      cmds: ['artisan make:firebase', 'artisan make:ads', 'artisan make:network', 'artisan make:database', 'artisan make:lang de fr ja'],
    },
    {
      icon: 'download',
      title: 'Ship a release',
      problem: 'Version bumps, signing keys, R8 rules and build names scattered across files and machines.',
      cmds: ['artisan bump minor', 'artisan make:aab --release', 'artisan make:apk --release --install'],
    },
    {
      icon: 'play',
      title: 'QA on a real phone',
      problem: 'Dark mode, large fonts, permissions and a clean status bar for store screenshots mean digging through Settings every time.',
      cmds: ['artisan app:install', 'artisan app:dark on', 'artisan app:font 1.3', 'artisan app:reset-perms', 'artisan app:demo on', 'artisan app:shot'],
    },
    {
      icon: 'sparkle',
      title: 'Work with your AI agent',
      problem: 'Agents hand-write code the generators already write, and forget the project between sessions.',
      cmds: ['artisan install:skills', 'artisan prompt gallery "add a favourite button"', 'artisan prompt all', 'artisan check:skills'],
    },
  ],
  // From `artisan list` (v0.31.0), grouped by job.
  commandGroups: [
    {
      group: 'make:',
      blurb: 'Generators',
      commands: [
        ['make:app [--color] [--multi|--single]', 'A whole app on a fresh project: :config and 12 core modules by layer, a theme from one colour, Splash, Language, Main and Settings, the :ai workspace, wired'],
        ['make:feature [name] [--layers]', 'A feature module (or package) with Activity, ViewModel, State, Action, Event, layout and tests, wired with a route'],
        ['make:screen [name] [--module]', 'A screen in a module you pick, with its manifest entry and tests'],
        ['make:pipe [name] [--when onCreate]', 'A screen behaviour: a ScreenConfig setting, its pipe and its line in pipeline.kt'],
        ['make:guard [name] [--on route,route]', 'A guard asked before screens open, like Laravel middleware'],
        ['make:firebase', 'Events, Crashlytics, Messaging, Remote Config (one BOM, latest versions), Timber and the Event Box'],
        ['make:ads', 'Banner, native, interstitial, app open, splash, exit sheet, GDPR and a More Apps fallback'],
        ['make:network', 'One OkHttp client, Retrofit per base URL, safeCall { } -> ApiResult: retries, no internet, no crash'],
        ['make:database [--name] [--tables]', 'Room: an entity and DAO per table, one database for the app. Again: new tables, with their migration'],
        ['make:lang [codes...]', 'Every string in each language folder + the Android 13 locale config'],
        ['make:ai', 'The :ai agent workspace: README, workflow, events, skills, plans, edge cases, assets'],
        ['make:cases [kind]', 'The edge cases of one kind of app (phone_call), on top of the common ones'],
      ],
    },
    {
      group: 'release',
      blurb: 'Build & ship',
      commands: [
        ['make:apk [--release|--debug] [--install]', 'Runs the tests, then an APK into the :ai release/ folder (signing key there too), then install it'],
        ['make:aab [--release|--debug]', 'Play Store bundle + a universal APK to install'],
        ['bump [patch|minor|major|code]', 'Raise versionName / versionCode and start the workflow folder'],
        ['make:bundle [feature] --since <tag>', 'Snapshot a feature into a re-apply bundle for another copy of the app'],
      ],
    },
    {
      group: 'see',
      blurb: 'Your app at a glance',
      commands: [
        ['app:dashboard [--watch]', 'The whole app on one page in your browser: screens, routes, modules, ads, events, and what to fix'],
        ['about', 'Name, version, build tools, SDKs, what artisan set up, and whether a release is ready'],
        ['list:screens', 'Every screen: module, route, layout, ViewModel, events, ads, and the screens it opens'],
        ['route:list', 'Every route, the screen it opens, and what it takes to open it'],
        ['list:modules', 'What each module uses and what uses it; circles and unused ones flagged'],
        ['config:show [file]', 'Every switch in the config folder; the ones not ready for a release flagged'],
        ['list:bindings · list:pipes', 'What the container binds · every screen pipe and when it runs'],
        ['list:placements · list:keys', 'Every ad placement · every Remote Config key with its values'],
        ['stats', 'Code per module, biggest files, notes totals'],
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
        ['app:flag [name] [on|off|reset]', 'Turn a feature flag on or off on the phone (debug builds)'],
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
      blurb: 'Tests & health',
      commands: [
        ['test [feature] [--filter] [--compact]', 'Every test by name, passed or failed, and why it failed'],
        ['check:health [area]', 'Everything to fix in one list, the worst first'],
        ['list:cases [area|words|id]', 'The edge cases to get right: 207 in 15 areas'],
        ['check:skills', 'Agent skills against the code: names that are gone, and older versions'],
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
        ['prompt [screen|area|issue|tests|all] ["task"]', 'A prompt for your agent, copied: the files, skills and checks, or the exact fix'],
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
        ['project:update [--dry-run]', 'Bring the project’s artisan code up to this artisan, and list what’s left'],
        ['status · version', 'Phase table and open items · artisan and project versions'],
        ['purge [what] [--dry-run] · purge undo', 'Remove what artisan generated, safely, and bring it back'],
        ['completion · hotkeys', 'Tab completion for PowerShell, bash, zsh, fish · Ctrl+g hotkeys'],
        ['init', 'Write artisan.json with what it detected (your own commands go there)'],
        ['self:update', 'Update kotlin-artisan to the latest release'],
      ],
    },
  ],
  // The config folder: one file per concern, like Laravel's config/.
  configTree: [
    ['config/', ':config, next to :app'],
    ['  app.kt', 'AppConfig: the two release flips'],
    ['  ads.kt', 'AdsConfig: ads on/off, app id, loader'],
    ['  features.kt', 'FeaturesConfig: feature flags'],
    ['  splash.kt', 'SplashConfig: ad wait, shortest show'],
    ['  language.kt', 'LanguageConfig: first launch, loader'],
    ['  anim.kt', 'AnimConfig: motion, speed, lists'],
    ['  gdpr.kt', 'GdprConfig: consent while testing'],
    ['  logging.kt', 'LoggingConfig: Timber, tags'],
    ['  firebase.kt', 'FirebaseConfig: Crashlytics, Remote'],
    ['  events.kt', 'EventsConfig: the event box'],
    ['  database.kt', 'added by make:database'],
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
    ['  test/cases/', '207 edge cases, one file per area'],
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
    text: `${artisan.summary} ${artisan.commandGroups.flatMap((g) => g.commands.map((c) => c[0])).join(' ')} code generator make:app make:feature dashboard tests edge cases prompt container routes guard feature flags room database laravel artisan adb cli terminal command line open source ai agents claude code codex cursor`,
  },
]
