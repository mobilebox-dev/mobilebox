# mobilebox

Watch a [Mobilebox](https://mobilebox.dev) phone live: its screen, plus every action your AI agent takes on it, in its own window. A cursor moves to each target, taps ripple, swipes leave a trail, typed text appears, and each step gets a caption.

![Live view: a cursor, taps, swipes, typed text and a caption for every step](https://github.com/mobilebox-dev/mobilebox/raw/main/.github/readme/live-view.gif)

```bash
export MOBILESANDBOX_API_KEY=...        # from https://mobilebox.dev/dashboard
npx mobilebox watch <phone_id>          # or pass the viewer link your agent got from watch_phone
```

Mobilebox gives AI agents cloud phones over MCP and a REST API: create a phone, read the screen, tap, type, install apps. Your agent can open the live view itself with the `watch_phone` MCP tool or `POST /v1/phones/{id}/view`.

## Tools for the Vercel AI SDK

`mobilebox/ai` gives `generateText` and `streamText` the Mobilebox MCP tools: `create_phone` (Android, or an iPhone simulator with `platform: "ios"`), `observe`, `act`, `screenshot`, `install_app`, `park_phone`, `delete_phone` and more.

```bash
npm i mobilebox ai @ai-sdk/mcp
```

```ts
import { generateText, isStepCount } from 'ai';
import { mobileboxTools } from 'mobilebox/ai';

const mobilebox = await mobileboxTools(); // reads MOBILESANDBOX_API_KEY
const { text } = await generateText({
  model: 'openai/gpt-5-mini',
  prompt: 'Open Settings > Display on a new phone, tell me the brightness level, then delete the phone.',
  tools: mobilebox.tools,
  stopWhen: isStepCount(10),
});
await mobilebox.close();
console.log(text);
```

Pass `tools: ['create_phone', 'observe', 'act', 'delete_phone']` to give the model fewer tools. Phones cost $0.01 a minute (iPhone $0.03) while they run, so tell the model to delete its phone.

- Website and pricing: https://mobilebox.dev
- Docs: https://mobilebox.dev/docs
- MCP server: `https://mobilebox.dev/mcp` (registry name `dev.mobilebox/mobilebox`)
- Examples: https://github.com/mobilebox-dev/mobilebox

Node 20 or newer. `npx mobilebox watch` has no dependencies; `mobilebox/ai` needs `@ai-sdk/mcp`. MIT.

## A provider for agent-device

[agent-device](https://github.com/callstack/agent-device) (Callstack) drives phones for coding agents. This package is also its Mobilebox provider plugin: each agent-device session gets its own cloud Android phone or iOS simulator, deleted when the session closes.

```bash
agent-device plugins add mobilebox
export MOBILEBOX_API_KEY=mbx_...
export AGENT_DEVICE_SESSION=checkout-android
agent-device connect mobilebox
agent-device install com.example.app ./app-debug.apk
agent-device open com.example.app
agent-device snapshot -i
```

What it supports and how it is built: [packages/agent-device](https://github.com/mobilebox-dev/mobilebox/tree/main/packages/agent-device#readme).

### Pre-booked phones (DeviceRouter / contract v3)

The `mobilebox/agent-device` provider also contributes `hostedAttachment.inspect` and
`hostedAttachment.bind`. The package's existing `agent-device` metadata declares
`apiVersion: 3` and `provider: "mobilebox"`; v3 discovers attachment support on that
runtime contribution (there is no separate hosted-attachment manifest claim).

A booking supplies an `AttachmentInput` with `platform: "android"` or `platform: "ios"`, `sessionId`,
`expiresAt`, `token` (an `mbx_pt1.` per-phone scoped bearer from `POST /v1/phones/{id}/tokens`), and nonsecret data:

```json
{ "phone_id": "ph_example", "baseUrl": "https://mobilebox.dev", "android": "14" }
```

`baseUrl` defaults to `https://mobilebox.dev`; core's `proxyBaseUrl`, when present,
is the API prefix instead. If both are supplied they must match. URLs require
HTTPS (HTTP loopback is allowed for testing), without embedded credentials,
queries or fragments. `android` is optional and defaults to `14` (also `12`, `13`).
For iOS omit `android`: `{ "phone_id": "ph_example", "baseUrl": "https://mobilebox.dev" }`. Inputs use `platform: "ios"`; the v0.22 runtime device uses `platform: "apple", appleOs: "ios", kind: "simulator", target: "mobile"`, matching Callstack’s iOS providers. Other data fields are refused. The stable assignment includes the normalized API
prefix and phone id, never the token, so renewing credentials preserves identity.

Inspection and binding perform no I/O. Binding uses only the booking's credentials,
ignoring factory options and ambient environment variables. A local lease exposes
the assigned phone through the same open, snapshot, screenshot and action handlers
as a standalone phone; only one lease can hold an attachment at a time. Close,
lease release, expired-lease recovery and disconnect/shutdown release local state
without creating, parking or deleting a phone. After release another lease can
attach to the same phone; after shutdown bind a new runtime. Expired attachments
reject device requests, including requests through a retained interactor.

The booking owner must end the rental through REST. This provider support alone
does not add Mobilebox to DeviceRouter's hosted vendor catalog or create scoped
booking tokens; catalog onboarding and token issuance belong to the booking service.
The existing `connect mobilebox` flow still creates a phone on the first command
and deletes it on lease release or shutdown.

Scoped attachments only use operate routes under `/v1/phones/{phone_id}`. They never read `/v1/account` or list `/v1/phones`, park/delete rentals, install by `build_id`, or submit vault `login` fields. The booking owner revokes access with `DELETE /v1/phones/{id}/tokens` and deletes the rental separately.
