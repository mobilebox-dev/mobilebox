<a href="https://mobilebox.dev/?via=readme">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.png">
    <img src=".github/readme/banner-light.png" alt="Mobilebox: Cloud phones for your agents" width="100%">
  </picture>
</a>

<p align="center"><b>Mobilebox: Cloud phones for your agents (hosted Android MCP server + iOS simulators)</b><br>Phones for your agents: each agent gets its own cloud Android phone over MCP, reads the screen, taps, types and installs your APK. Ready in ~1.4 s, parked phones free.<br>Cloud Android: <b>$0.01/min, per second, $2 free credit + 15 free iOS min, no card</b>.</p>

**Mobilebox is a hosted Android MCP server that gives your AI agent a phone it can use.** Claude Code, Codex, Cursor or your own agent loop creates a cloud Android 14 phone, an iPhone or iPad simulator or a real Android device, reads the screen as numbered elements, taps, types, installs your APK or iOS build, then parks or deletes the phone. Cloud Android costs $0.01 per phone-minute, iPhone and iPad simulators $0.03, and iOS cloud builds $0.05 per build-minute, billed per second on $10/$100 monthly plans.

- **Measured, 2026-11-22** ([method, scripts and CSV](benchmarks)): a Mobilebox Android phone, handed over pre-booted, was ready for its first screenshot in 1.35 s (median of 10; p90 1.51 s), down from 20.0 s that morning. A large phone boots fresh in about 17 s (first screenshot 18.9 s, median of 10, 2026-12-01). The scripted task cost $0.01.
- **Measured, 2026-11-08**: a Mobilebox phone was ready for its first screenshot in 19.4 s (median of 10) and a 10-minute session cost $0.10. On a GitHub Actions runner, the same start took 20.3 s, against 50 s for the Android emulator with KVM and 813 s without it (one run).
- **Fair comparison:** in the same benchmark Limrun started in 0.98 s ($0.04 a minute on its $20 plan), and Clousd lists a lower price ($0.004 a minute, as published on 2026-11-10). [All cloud phones for AI agents, compared](https://mobilebox.dev/blog/best-cloud-phones-for-ai-agents?via=readme).

<p align="center">
  <a href="https://mobilebox.dev/?via=readme">Website</a> ·
  <a href="https://mobilebox.dev/docs?via=readme">Docs</a> ·
  <a href="#quickstart">Quickstart</a> ·
  <a href="https://cursor.com/install-mcp?name=mobilebox&config=eyJ1cmwiOiJodHRwczovL21vYmlsZWJveC5kZXYvbWNwIn0%3D">Add to Cursor</a> ·
  <a href="https://mobilebox.dev/blog/screenshots-in-every-pull-request?via=readme">Screenshots in every PR</a> ·
  <a href="https://registry.modelcontextprotocol.io/v0/servers?search=dev.mobilebox/mobilebox">MCP registry</a>
</p>

<p align="center">
  <a href="https://github.com/mobilebox-dev/mobilebox/actions/workflows/ci.yml"><img src="https://github.com/mobilebox-dev/mobilebox/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://glama.ai/mcp/connectors/dev.mobilebox/mobilebox"><img src="https://glama.ai/mcp/connectors/dev.mobilebox/mobilebox/badges/score.svg" alt="Rated A on Glama"></a>
  <a href="https://agentready.nagent.ai/launches/awards/day/2026-12-09"><img src="https://img.shields.io/badge/Nagent-%231_Agent_of_the_Day%2C_9_Dec_2026-2a46d1" alt="#1 Agent of the Day on Nagent, 9 Dec 2026"></a>
  <a href="https://agentready.nagent.ai/agent-readiness/mobilebox.dev"><img src="https://img.shields.io/badge/agent--ready-96%2F100-2a46d1" alt="Agent-ready 96/100 (A+) on Nagent"></a>
  <a href="https://registry.modelcontextprotocol.io/v0/servers?search=dev.mobilebox/mobilebox"><img src="https://img.shields.io/badge/MCP_registry-official-2a46d1" alt="Official MCP registry: dev.mobilebox/mobilebox"></a>
  <a href="https://www.npmjs.com/package/mobilebox"><img src="https://img.shields.io/npm/v/mobilebox?color=2a46d1&label=npm" alt="npm: mobilebox"></a>
  <a href="https://mcpservers.org/servers/fifteena/mobilebox"><img src="https://mcpservers.org/badge.svg" alt="Listed on mcpservers.org" height="20"></a>
  <a href="https://github.com/mobilebox-dev/android-smoke-action"><img src="https://img.shields.io/github/v/release/mobilebox-dev/android-smoke-action?label=GitHub%20Action&color=2a46d1&logo=githubactions&logoColor=white" alt="GitHub Action: android-smoke-action"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2a46d1" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://cursor.com/install-mcp?name=mobilebox&config=eyJ1cmwiOiJodHRwczovL21vYmlsZWJveC5kZXYvbWNwIn0%3D"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cursor.com/deeplink/mcp-install-light.svg"><img src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Add Mobilebox to Cursor" height="32"></picture></a>
  <a href="https://insiders.vscode.dev/redirect/mcp/install?name=mobilebox&inputs=%5B%7B%22id%22%3A%22mobilebox_key%22%2C%22type%22%3A%22promptString%22%2C%22description%22%3A%22Mobilebox%20API%20key%22%2C%22password%22%3Atrue%7D%5D&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmobilebox.dev%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer%20%24%7Binput%3Amobilebox_key%7D%22%7D%7D"><img src="https://img.shields.io/badge/Install_in_VS_Code-111111?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install Mobilebox in VS Code" height="32"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/demo-dark.webp">
    <img src=".github/readme/demo-light.webp" alt="An agent finds the height of the Matterhorn on Wikipedia on a Mobilebox phone: 8 MCP calls, done in 24.6 s, answer 4,478 m (14,692 ft)" width="820">
  </picture>
  <br><sub>Phone screens are unedited API screenshots from one recorded run; steps and times are its MCP calls, from the home screen on. Playback shortened.</sub>
</p>

<p align="center">
  <picture>
    <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset=".github/readme/stats-dark-narrow.png">
    <source media="(max-width: 600px)" srcset=".github/readme/stats-light-narrow.png">
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/stats-dark.png">
    <img src=".github/readme/stats-light.png" alt="$2 free starter credit + 15 free iOS min, no card · $10/$100 monthly plans · Cloud Android $0.01/min, 1.35 s warm start · iOS simulators $0.03/min · iOS builds $0.05/min · 25 MCP tools · Real Android Custom" width="820">
  </picture>
  <br><sub>Ready time: first screenshot of a cloud Android phone, median of 10 on 2026-11-22 (<a href="benchmarks">benchmarks</a>).</sub>
</p>

<p align="center">Works with &nbsp;
  <img src=".github/readme/claude.svg" width="16" height="16" alt="">&nbsp;Claude&nbsp;Code &nbsp;
  <img src=".github/readme/openai.svg" width="16" height="16" alt="">&nbsp;Codex &nbsp;
  <img src=".github/readme/cursor.svg" width="16" height="16" alt="">&nbsp;Cursor &nbsp;
  <img src=".github/readme/mcp.svg" width="16" height="16" alt="">&nbsp;any&nbsp;MCP&nbsp;client
</p>

- **Listed** in the [official MCP registry](https://registry.modelcontextprotocol.io/v0/servers?search=dev.mobilebox/mobilebox) as `dev.mobilebox/mobilebox`, tool definitions rated **A** on [Glama](https://glama.ai/mcp/connectors/dev.mobilebox/mobilebox).
- **Checked on every deploy:** an end-to-end run on production that uses only the public docs (create, install, tap, type, park, resume, delete over REST and MCP).

## Quickstart

**Claude Code or Codex: install the plugin.** Sign in once in the browser, no key to copy. Your agent checks for an emulator, simulator or connected phone on your machine first, and starts a cloud phone when there is none.

```bash
# Claude Code (from Anthropic's plugin directory), then run /mcp inside it to sign in
claude plugin install mobilebox@anthropic-plugin-directory

# Codex
codex plugin marketplace add mobilebox-dev/mobilebox
codex plugin add mobilebox@mobilebox
codex mcp login mobilebox
```

If your Claude Code doesn't find it, run `claude plugin marketplace add mobilebox-dev/mobilebox`, then `claude plugin install mobilebox@mobilebox`.

**Any other client, or with an API key:**

**1. Get a key.** [Sign up](https://mobilebox.dev/signup?via=readme) (new workspaces get free credit) and create an agent key in the [dashboard](https://mobilebox.dev/dashboard?via=readme).

```bash
export MOBILESANDBOX_API_KEY=...   # keep it in your shell or secret manager, never in a prompt
```

**2. Add Mobilebox to your agent.**

```bash
claude mcp add --transport http mobilebox https://mobilebox.dev/mcp \
  --header "Authorization: Bearer $MOBILESANDBOX_API_KEY"
```

<details>
<summary>Codex, Cursor, a shared <code>.mcp.json</code>, other clients</summary>

**Codex**, `~/.codex/config.toml`:

```toml
[mcp_servers.mobilebox]
url = "https://mobilebox.dev/mcp"
bearer_token_env_var = "MOBILESANDBOX_API_KEY"
```

**Cursor**: the **Add to Cursor** button above installs the URL alone and Cursor signs you in over OAuth, no key. Or `.cursor/mcp.json` with the key:

```json
{ "mcpServers": { "mobilebox": { "url": "https://mobilebox.dev/mcp", "headers": { "Authorization": "Bearer ${env:MOBILESANDBOX_API_KEY}" } } } }
```

**Claude Code, shared through a committed `.mcp.json`** without the key in it. Keep `"type": "http"`, or Claude Code treats the entry as a stdio server:

```json
{ "mcpServers": { "mobilebox": { "type": "http", "url": "https://mobilebox.dev/mcp", "headers": { "Authorization": "Bearer ${MOBILESANDBOX_API_KEY}" } } } }
```

**Gemini CLI**: `gemini extensions install https://github.com/mobilebox-dev/mobilebox`, then `/mcp auth mobilebox` in Gemini to sign in ([`gemini-extension.json`](gemini-extension.json)).

**Other clients:** any MCP client with Streamable HTTP and a custom header. Hand-written clients also send `Accept: application/json, text/event-stream`. The registry entry is [`server.json`](server.json).
</details>

**3. Give it a task.**

> Use Mobilebox. Create a phone, open Settings and tell me which Android version it runs. Delete the phone at the end, even if a step fails.

Next: let your agent [test the APK you just built](examples/claude-code), or run the same check [in CI](examples/github-actions). No MCP client? [curl/walkthrough.sh](examples/curl/walkthrough.sh) does the whole loop over REST ([OpenAPI](https://mobilebox.dev/openapi.json?via=readme), [reference](https://mobilebox.dev/docs/reference?via=readme)).

## Watch your agent

<p align="center">
  <img src=".github/readme/live-view.gif" alt="The live view of a Mobilebox phone while an agent opens Wikipedia, types Matterhorn, opens the article and scrolls to Quick facts: a cursor moves to each target, a swipe leaves a trail, the typed text appears, and the log beside the phone captions every step, one of them failed with its reason." width="760">
  <br><sub>A real agent on a Mobilebox phone, recorded in the live view at real speed. One step fails, and the log says why.</sub>
</p>

Open a live view of any running phone and see every step as it happens: a cursor that moves to each target, a ripple for every tap, a trail for every swipe, the text as it is typed (dots in password fields), and a caption with its time for each step. Nothing depends on sound, and screen readers announce each caption.

```bash
npx mobilebox watch <phone_id>   # with MOBILESANDBOX_API_KEY set: opens the view in its own window
```

Over MCP, ask your agent to show you the phone: `watch_phone` returns the link (REST: `POST /v1/phones/{id}/view`). The dashboard has a Watch button on every running phone. The view is read-only and watching is free. Try it with [watch/watch.sh](examples/watch/watch.sh); details in the [API reference](https://mobilebox.dev/docs/reference?via=readme#watch-live).

## Tools

Phones, apps and the screen over MCP; REST adds binary APK upload, account balance and billed sessions. Sign in once with OAuth from any MCP client that supports it (Claude, ChatGPT, Cursor, VS Code): add `https://mobilebox.dev/mcp` and approve. Or send your key as `Authorization: Bearer`.

<details>
<summary>All tools and actions (generated from the live <code>tools/list</code>; CI fails when it drifts)</summary>

<!-- tools:start (generated by scripts/check-mcp.mjs --write) -->
| Tool | What it does | Arguments (`?` = optional) |
|---|---|---|
| `list_phones` | List this project's phones. | – |
| `create_phone` | Create a phone and wait until it is ready. | `platform?`, `device?`, `model?`, `display_hz?`, `android?`, `name?`, `idle_timeout?`, `max_duration?`, `country?`, `city?`, `network?`, `idempotency_key?`, `google?`, `size?`, `task?`, `auto_start?` |
| `start_phone` | Resume a parked phone and wait until it is ready; its apps, data and logins are kept. | `phone_id`, `idle_timeout?`, `max_duration?` |
| `park_phone` | Park a phone: shuts it down and stops billing. | `phone_id` |
| `clone_phone` | Copy a parked phone into new phones: same apps, data and logins, each with its own device identity (new ANDROID_IDs). | `phone_id`, `count?`, `name?`, `start?` |
| `run_maestro_flow` | Run a Maestro flow (YAML: appId, then steps like launchApp, tapOn, inputText, assertVisible, takeScreenshot) on a running Android phone and get pass/fail per step, the screenshots the flow took and Maestro's log. | `phone_id`, `flow?`, `env?`, `timeout_s?`, `run_id?` |
| `delete_phone` | Delete a phone and everything on it: apps, data and logins. | `phone_id` |
| `set_device` | Set where the phone is: country and city together, or timezone, locale and GPS one by one, plus the network its IP comes from or a proxy; its battery; the picture its camera app returns; Google services via microG (open source); whether it is a phone or a tablet; and a newer Android version. | `phone_id`, `timezone?`, `locale?`, `location?`, `proxy?`, `country?`, `city?`, `network?`, `battery?`, `camera_image?`, `google?`, `model?`, `android?`, `network_conditions?` |
| `install_app` | Install or update an app. | `phone_id`, `url?`, `path?`, `build_id?`, `package?`, `grant_permissions?`, `replace?` |
| `list_apps` | List the apps installed on this phone; with system: true also the phone's own apps (e.g. the browser that opens links), marked system. | `phone_id`, `system?` |
| `uninstall_app` | Uninstall an app and delete its data. | `phone_id`, `package` |
| `app_logs` | Read an installed app's own log lines (Android logcat, only that app's processes, crash reports included), how its processes last ended (crash, crash_native, anr, low_memory, user_requested for a force stop, …) and its newest ANR trace (the main thread's stack). | `phone_id`, `package?`, `since?`, `lines?`, `level?` |
| `push_file` | Put a file on the phone, e.g. a game file, mod, save or document an app imports through Android's file picker: from a public download URL (up to 2 GB) or inline content. | `phone_id`, `path`, `url?`, `content?`, `encoding?` |
| `pull_file` | Read a file from the phone's shared storage (/sdcard) or an app's own private folder (/data/data/<package>/…), e.g. a log, database, export or save an app wrote: text comes back as text and anything else as base64, up to 100 KB; PNG and JPEG as an image, up to 1 MB (larger files: GET /v1/phones/{id}/files over REST). | `phone_id`, `path?` |
| `observe` | Read the current screen as a numbered element list. | `phone_id` |
| `act` | Run up to 50 actions on the phone in order (tap, type, swipe, pinch to zoom, scroll, keys, open or close apps, open links, waits) and stop at the first failure. | `phone_id`, `actions` |
| `screenshot` | Take a screenshot of the phone. | `phone_id` |
| `watch_phone` | Get a link to the phone live, for the user: its screen with each of your actions drawn on it (cursor, taps, swipes, typed text) and a caption per step. | `phone_id`, `interactive?`, `ttl_seconds?` |
| `embed_phone` | Get an iframe URL that shows this running Android phone live inside your own web app, for its end users (an app preview): signed, short-lived, framed only by the origin you name, which must be on the workspace's allowed list (PUT /v1/embed/origins). | `phone_id`, `origin`, `interactive?`, `ttl_seconds?` |
| `preview_app` | An app preview for your own web app in one call: gets the end user's phone (theirs again, started if parked, or a new one; Android at 30 Hz), installs the APK or the iOS build, or opens the Expo link in the matching Expo Go, waits until the app is on screen, and returns an iframe URL framed only by origin (on the workspace's allowed list: PUT /v1/embed/origins), or without origin a link for a browser tab. | `platform?`, `apk_url?`, `expo_url?`, `ios_app_url?`, `end_user?`, `origin?`, `interactive?`, `ttl_seconds?`, `idempotency_key?` |
| `record_screen` | Record the phone's screen as a video for the proof: "start" before the run, then publish_proof stops it and adds an MP4 link to the PR comment (stored and deleted with the proof's screenshots, after 30 days). | `phone_id`, `action` |
| `publish_proof` | Publish this run's proof for a pull request: returns Markdown to post as the PR comment (passed or failed, duration and cost from the phone's session, up to 3 screenshots, and a link to the screen recording if record_screen started one) and the screenshot URLs. | `phone_id`, `title`, `status`, `screenshots?`, `labels?`, `idempotency_key?` |
| `request_login` | Your user signs in for you. | `phone_id`, `site?` |
| `build_app` | Build an iOS app from its source in the cloud (Xcode on a Mac, from any OS) and, with phone_id, install and open it on an iPhone or iPad in the same call. | `build_id?`, `git_url?`, `ref?`, `token?`, `source_url?`, `source_base64?`, `path?`, `scheme?`, `configuration?`, `project?`, `workspace?`, `xcodegen?`, `tuist?`, `platform?`, `phone_id?`, `model?`, `task?` |
| `request_capability` | Tell Mobilebox what your task needed and didn't get; it's recorded and read by the team. | `what`, `why?` |
<!-- tools:end -->

Actions for `act`: `tap`, `long_press`, `swipe`, `scroll`, `scroll_to`, `type`, `key`, `back`, `home`, `open_app`, `close_app`, `wait`, `wait_for`. Targets: `{"text":"OK"}` (best default), `{"ref":3}`, `{"id":"com.app:id/login"}`, `{"desc":"Navigate up"}`, `{"x":540,"y":1200}`. REST only: `POST /v1/phones/{id}/apps` (APK upload), `GET /v1/account`, `GET /v1/phones/{id}/sessions`. Full vocabulary: [API reference](https://mobilebox.dev/docs/reference?via=readme).
</details>

## Examples

Each creates a phone, checks one outcome and deletes the phone, also when the check fails. All ran against production: on 2026-11-04, and the live view example on 2026-11-05 ([RUNS.md](examples/RUNS.md)).

| Example | Shows | Needs |
|---|---|---|
| [curl/walkthrough.sh](examples/curl/walkthrough.sh) | create, observe, act, screenshot, delete | bash, curl, jq |
| [watch/watch.sh](examples/watch/watch.sh) | open the live view, then act while you watch | bash, curl, jq; Node for `npx mobilebox` |
| [python/mobilebox.py](examples/python/mobilebox.py) | minimal client + Settings check | Python 3.9+, stdlib |
| [typescript/mobilebox.ts](examples/typescript/mobilebox.ts) | minimal client + Settings check | Node 24 |
| [claude-code/](examples/claude-code) | Claude Code tests the APK you just built | an arm64 or universal APK |
| [github-actions/](examples/github-actions) | APK smoke test in a workflow | a repo secret with your key |
| [app-builder-preview/](examples/app-builder-preview) | your product shows each user their app on a live phone: a phone per end user, Expo or APK, embed, signed webhooks, usage per user | Node 20+, a public URL (a tunnel) |
| [proof-demo-calculator](https://github.com/mobilebox-dev/proof-demo-calculator/pulls?q=is%3Apr) | a real app (a Fossify Calculator fork) where every PR gets a proof comment: last screen, steps, time, cost | nothing: open its pull requests |
| [packages/python/](packages/python) | `mobilebox` Python client and `langchain-mobilebox` LangChain tools | Python 3.10+ |
| [integrations/](examples/integrations) | OpenAI Agents SDK, LangGraph, CrewAI, browser-use, Mastra, Vercel AI SDK, Claude Agent SDK, OpenHands, Haystack | the framework and a model key |

## Guides

Answers to the questions people ask before they pick a phone for their agent, each with prices and measured numbers on mobilebox.dev:

- **Which one?** [Cloud Android for AI agents, compared](https://mobilebox.dev/blog/cloud-android-for-ai-agents-compared) and the [cheapest cloud Android phone per minute](https://mobilebox.dev/blog/cheapest-cloud-android-phone-per-minute), with start times from the [benchmarks](https://mobilebox.dev/benchmarks). Already on Limrun? [Limrun alternatives](https://mobilebox.dev/blog/limrun-alternatives).
- **Connect an agent:** the [hosted Android MCP server](https://mobilebox.dev/android-mcp-server) for Claude Code, Cursor, Codex or any MCP client, and the [iOS simulator MCP server](https://mobilebox.dev/ios-simulator-mcp). What a [mobile sandbox](https://mobilebox.dev/mobile-sandbox) is, in one page.
- **Test your app:** [how AI agents test mobile apps](https://mobilebox.dev/blog/test-mobile-apps-with-ai-agents) (four routes, honestly compared; [auf Deutsch](https://mobilebox.dev/de/mobile-apps-mit-ki-agenten-testen)), [an AI agent for your mobile apps](https://mobilebox.dev/app-automation), and [iPhone and iPad simulators without a Mac](https://mobilebox.dev/ios).
- **Show it to people:** [watch your agent live](https://mobilebox.dev/live-view), or [embed a live phone in your own web app](https://mobilebox.dev/app-preview) for your users ([embed guide](https://mobilebox.dev/docs/embed)).
- **Costs:** [pricing](https://mobilebox.dev/pricing): $0.01 a minute on Android, $0.03 on iOS, billed per second.

## Pricing

| Device | Price |
|---|---|
| Cloud Android 14 phone (arm64) | $0.01 per phone-minute |
| Large cloud Android phone, 4 GB RAM (`size: "large"`) | $0.02 per phone-minute |
| iPhone and iPad (`platform: "ios"`) | $0.03 per phone-minute |
| Real Android device (`device: "real"`) | Custom |
| Dedicated devices | On request |
| iOS builds from source (`build_app`, no Mac) | $0.05 per build-minute |

Billed per second while a phone is ready, with a one-minute minimum per session. Boot time and parked phones are free. New workspaces get **$2 of no-card starter credit** (200 cloud Android minutes) plus **15 free iOS simulator minutes**. Continue on **$10/month** ($10 of phone time) or **$100/month** ($100 of phone time and more phones running at once); usage beyond the included time is billed on the subscription at the same rates. Over 100 devices: [contact sales](https://calendly.com/mustafa-yenler/30min). [Pricing](https://mobilebox.dev/pricing?via=readme).

<details>
<summary>Requests and sessions</summary>

- Up to 20 actions per `act` call, 256 KB of JSON per request, waits up to 55 s per call, APK uploads up to 300 MiB.
- Phones park after 5 idle minutes (`idle_timeout`, 60–3,600 s) and after 15 minutes of running (`max_duration`, up to 3 hours).
- All keys of a workspace (called *project* in the API) share its phones and balance.
- Apps with strict root or integrity checks (e.g. Play Integrity) may not run on a cloud phone; use a real Android device for those.
</details>

## Security

Each phone is an isolated Android sandbox on Mobilebox servers in Germany, reachable only through the API. Keys are per workspace, stored hashed and never logged. Mobilebox runs no model: screen content goes only to your agent.

<details>
<summary>Security model</summary>

- **Your key is a bearer token for one workspace.** Every key in a workspace can see and control all of its phones and spend its balance. For a hard boundary between two agents or customers, use separate workspaces, not separate keys.
- **Agent keys only control phones.** They cannot sign into the dashboard or create other keys. Revoke or rotate keys in the dashboard.
- **The phone is a sandbox, not your machine.** Each phone is a cloud Android 14 phone on Mobilebox servers in Nuremberg, Germany. There is no public ADB or shell. Phones can reach the internet (or the SOCKS5 proxy you set) but not each other or Mobilebox's internal network.
- **Screen content goes to your agent, and from there to its model provider.** Don't put data on a phone that you aren't allowed to send to your agent's model.
- **We don't look into phones** except to fix a fault you report or when the law requires it. Park keeps apps, data and logins; delete removes them. Deleting a phone does not log out sessions on third-party servers.
- Details: [privacy policy](https://mobilebox.dev/privacy?via=readme), [key security](https://mobilebox.dev/blog/android-api-key-security?via=readme). Found a vulnerability? See [SECURITY.md](SECURITY.md).
</details>

## FAQ

**How can I give Claude Code an Android phone?** Install the plugin from the [Quickstart](#quickstart) and sign in once. Claude Code gets a cloud Android phone it can read and control, without the Android SDK, ADB or an emulator on your machine. Walkthrough: [how Claude Code tests your Android app](https://mobilebox.dev/blog/claude-code-android-app-testing).

**Is there a hosted Android MCP server for Claude Code, Cursor or Codex?** Yes: `https://mobilebox.dev/mcp`, Streamable HTTP, with OAuth or a bearer key. The phones run in our cloud, so it also works from CI runners and cloud sandboxes where no emulator can run. [Android MCP server](https://mobilebox.dev/android-mcp-server).

**How is it different from mobile-mcp, Appium MCP or Maestro MCP?** Those are free and run on your machine, driving an emulator, simulator or USB device you provide. Mobilebox brings the phone, keeps its apps and sign-ins while it is parked, and runs where your agent runs. [The three local servers compared](https://mobilebox.dev/blog/maestro-mcp-vs-mobile-mcp-vs-appium-mcp).

| | Local MCP server (mobile-mcp, Appium MCP) | Mobilebox, hosted |
|---|---|---|
| Where the phone runs | An emulator or USB phone on your machine | Our cloud |
| Setup | Android SDK, ADB, a system image | One URL and a key |
| CI, sandboxes, remote dev boxes | Only with nested virtualization or a device | Yes |
| State between sessions | Whatever your emulator keeps | Apps, data and sign-ins kept while parked |
| A person watching | Someone at the machine | A [live view](https://mobilebox.dev/live-view) link |

**What is the best cloud Android phone API for AI agents?** It depends on what you optimise for. Limrun started faster in our benchmark, Clousd lists a lower price, and some services sell real phones by the month. Every option side by side, with published prices and measured start times: [cloud phones for AI agents, compared](https://mobilebox.dev/blog/best-cloud-phones-for-ai-agents).

**Is there an E2B-style sandbox for Android apps?** Yes, that is what a Mobilebox phone is: created over an API in about 1.4 s, isolated, parked for free with its state, then resumed or deleted. [Android vs code sandboxes](https://mobilebox.dev/blog/android-vs-agent-sandboxes).

**How can AI agents test mobile apps automatically?** Give the agent a phone and your build: it installs the APK or simulator build, walks the screens, and reports what it saw with screenshots. [Four routes, compared](https://mobilebox.dev/blog/test-mobile-apps-with-ai-agents).

**Can I show a live phone inside my own web app?** Yes. `POST /v1/phones/{id}/embed` returns a signed iframe link that only your origin can frame, view-only or interactive. [App previews](https://mobilebox.dev/app-preview).

**What does it cost?** $0.01 per phone-minute on Android and $0.03 for iPhone and iPad simulators, billed per second with a one-minute minimum. Real Android pricing is custom. Parked phones are free. New workspaces get $2 of starter credit plus 15 free iOS simulator minutes, no card needed, then continue on a $10 or $100 monthly plan.

**Can the phone get SMS codes or run Play Store apps?** Yes. The `receive_sms` action delivers a test SMS (a one-time code) to the phone's apps ([SMS and OTP testing](https://mobilebox.dev/test-sms-otp-android?via=readme)), and `google: "microg"` switches on Google services (push, Firebase Auth, Maps) for Play Store apps you install as an APK ([Play Store apps](https://mobilebox.dev/android-emulator-play-store?via=readme)).

## For agents

Install it as an agent skill (Claude Code, Codex, Cursor and others): `npx skills add mobilebox-dev/mobilebox` ([skills/mobilebox/SKILL.md](skills/mobilebox/SKILL.md)).

[AGENTS.md](AGENTS.md) is the operating guide: the loop, targets, error recovery and cleanup. Live versions: [skill.md](https://mobilebox.dev/skill.md?via=readme), [llms.txt](https://mobilebox.dev/llms.txt?via=readme).

---

Questions: hello@mobilebox.dev, or [open an issue](../../issues). [MIT](LICENSE) for this repository; the hosted service is covered by its [terms](https://mobilebox.dev/terms?via=readme).
