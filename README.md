# Kibble Card

Four Lovelace cards for the [Kibble](https://github.com/nphil/kibble) Petkit feeder integration:
`kibble-card` (the daily hero — live camera with a "who's been by" overlay, bowl status, feed,
schedule), `kibble-timeline-card` (every visit, meal and feed, newest first, with real photos and
a sheet for saying who is in each photo), and `kibble-cats-card` (enrolled
cats, a photo-by-photo review screen for what the identity engine couldn't name, and per-cat training photos), and
`kibble-schedule-card` (the feeding schedule on its own, already open, for a dashboard pop-up).
Full design rationale in [`DESIGN.md`](DESIGN.md).

Every card is one responsive component — no layout config beyond the device picker and a couple
of optional fields. Container queries drive the responsive behavior, never viewport queries.

## Install

Home Assistant 2026.11 and newer: add `nphil/kibble-card` from the built-in Marketplace (public GitHub
repository with a `hacs.json`; the card file `kibble-card.js` is attached to every release). Before
2026.11: HACS → Frontend → ⋮ → Custom repositories → `https://github.com/nphil/kibble-card`.

1. Install "Kibble Card". If the resource is not added for you, add it under Settings → Dashboards →
   Resources → `/local/community/kibble-card/kibble-card.js` (type: JavaScript Module). The older
   `/hacsfiles/kibble-card/kibble-card.js` path keeps working.
2. Works on Home Assistant 2026.10 and 2026.11.
3. Add whichever cards you want to a dashboard:

   ```yaml
   type: custom:kibble-card
   device_id: <your Kibble device>
   # scrypted_id: "238"           # optional: Scrypted device id of the feeder camera — upgrades
   #                              # the already-live hero to low-latency WebRTC with hold-to-talk
   # name: Plant room             # optional label shown on the camera
   # settings_hash: "#settings"   # optional: gear opens this Bubble Card pop-up instead of the in-card dialog
   # schedule_hash: "#schedule"   # optional: dashboard owns the schedule; hides the "Next feed" line
   ```

   ```yaml
   type: custom:kibble-timeline-card
   device_id: <your Kibble device>
   # name: Today                  # optional label
   # limit: 30                    # optional: rows shown before older pages auto-load (default 30)
   # max_height: clamp(360px, calc(100dvh - 200px), 900px) # optional: the rail's scroll cap, or "none" to grow with the page
   ```

   ```yaml
   type: custom:kibble-schedule-card   # the schedule alone, already expanded: host it in a pop-up
   device_id: <your Kibble device>     # (pair with the hero's `schedule_hash`); YAML only, no visual editor
   ```

   Or use each card's visual editor — the required field is always just the device picker. Every
   entity id is resolved from the device at render time; you never type one.

### Live view and two-way audio

The hero shows a **Live** button as soon as the Kibble device has a camera entity, which the
integration creates automatically for a reachable feeder — no extra setup, unlike below. That
baseline video comes through Home Assistant's own `<ha-camera-stream>` (the same element the
built-in Picture Glance/Picture Entity cards use for `camera_view: live`), whichever of
HLS/WebRTC HA's `stream` integration negotiates.

Set `scrypted_id` on top of that and the hero upgrades to Scrypted's own low-latency WebRTC feed
plus **hold-to-talk** straight to the feeder — an optimisation this card takes when it's there,
never a requirement for live video itself. Requirements for the upgrade:

- [Scrypted](https://scrypted.app) with the feeder camera added, the
  [Kibble Scrypted plugin](https://github.com/nphil/kibble/tree/main/scrypted-plugin) attached to
  it (it provides the `Intercom` interface the return audio rides), and that mixin ordered
  **before** the WebRTC and HomeKit mixins — otherwise those plugins can't see `Intercom` and
  negotiate audio as rejected.
- The [Scrypted HA integration](https://github.com/koush/ha_scrypted) (HACS, a build from
  2026-12-13 or later). The card finds its config entry, asks HA for the integration's short-lived
  session cookie (`POST /api/scrypted_session`) and talks to Scrypted through HA's own
  authenticated proxy (`/api/scrypted/<entry id>/`), so no extra host, port or credential is
  configured here, the Scrypted token never reaches the browser, and nothing is exposed.
- `scrypted_id` is the camera's Scrypted device id (the number in its Scrypted URL, also shown as
  the "Scrypted NVR Card id").

With Scrypted configured and reachable, video and audio both come from it, which already holds
the feeder's one persistent stream — the card never opens a second connection to the feeder
itself. Talk is press-and-hold (pointer, touch or keyboard) so the feeder's speaker session lasts
exactly as long as the button is held. Without Scrypted (not configured, or its proxy token not
currently available), the hero falls back to the HA camera stream above automatically: the mute
toggle still works, but there is no talk button, since HA's own camera stream has no return-audio
channel to offer.

## What it looks like

Rendered against a mock `hass` (see [`dev/`](dev)) at 380/768/1200px in both themes —
[`screenshots/`](screenshots) has the full set for all three cards. A representative sample:

| | Light | Dark |
|---|---|---|
| Hero, idle, phone width (380px) | ![hero idle light 380](screenshots/hero-idle-light-380.png) | ![hero idle dark 380](screenshots/hero-idle-dark-380.png) |
| Hero, idle, two-column (1200px) | ![hero idle light 1200](screenshots/hero-idle-light-1200.png) | ![hero idle dark 1200](screenshots/hero-idle-dark-1200.png) |
| Timeline, tablet width (768px) | ![timeline light 768](screenshots/timeline-light-768.png) | ![timeline dark 768](screenshots/timeline-dark-768.png) |
| Cats, wide (1200px) | ![cats light 1200](screenshots/cats-light-1200.png) | ![cats dark 1200](screenshots/cats-dark-1200.png) |

The hero's dispensing/unreachable states and the original idle/kiosk-panel set from the v0.1.x
bowl redesign are still under `screenshots/` (`idle-*`, `dispensing-*`, `unreachable-*`); the
`hero-idle-*`, `timeline-*` and `cats-*` files above are this restyle's own set.

## Design

- **The video tells you who's been by.** A status overlay on the camera itself — a live dot
  (only when the camera is actually streaming), the cat's own avatar, and a plain sentence
  ("Pancake seen 4 min ago") — replaces the old footer/detection row entirely; it reads
  "Dispensing…" or the unreachable message in place of that sentence while either is true.
- **Every cat gets its own box and name.** With the integration's detection-overlay switch on,
  each animal the feeder is tracking gets a box in its cat's colour and a small name pill
  (avatar + name), fed by `kibble/vision/last`'s per-box `cat`; an animal not named yet gets a
  plain white box and no pill, and furniture the feeder ignores stays dashed. Pills flip inside
  their box when the video's own top chrome would cover them, and never overlap each other.
  The same overlay (`components/kibble-box-overlay.ts`, geometry in `lib/boxes.ts`) draws the
  detected boxes everywhere else too: the review sheet's scene photo, its photo grid and the
  full-screen photo viewer (one "show boxes" toggle, remembered, hides them all).
- **The bowl shows what is left in it**, from the feeder's "Food in bowl" sensor (in portions): the
  drawing is full to the rim at 12, and one line under it says the amount in words ("About 2½
  portions in the bowl", "Bowl is empty", "Bowl not seen yet"). With the divider fitted, the food
  is coloured in the proportion of the last meal (within 12 hours) that came from each hopper. A
  stream of kibble falls for as long as the feeder is dispensing, skipped under
  `prefers-reduced-motion` — the only other motion on the card besides the hold-to-feed ring.
- **Each hopper says how full it is**: a percentage, Low or Empty, with the art drawn to the same
  level. Tap one for the portions behind it, and to tell the feeder the level after a refill (Empty,
  ¼, ½, ¾ or Full). The feeder cannot measure it: it counts portions from the level you give, and
  marking a hopper empty teaches it how much that hopper really holds. Needs Kibble 0.30.19 with
  KibbleOS on the feeder; the stock Petkit stack shows Stocked, Low or Empty only.
- **Three actions on the face:** the portion picker (a 1–5 segmented picker, or a big +/− stepper
  wherever six 48px+ segments genuinely don't fit), one shared control on `number.feed_amount`
  with the divider out (single hopper), or two independent rows with it fitted (dual hopper),
  one per hopper, each its own food name/"Hopper N" label beside its own 0-5 picker on
  `number.feed_amount_hopper_1`/`_2` (0 means nothing from that side); the press-and-hold feed
  button (600ms, the anti-accident lock for a touchscreen a cat can step on; becomes **Cancel**
  on a single tap while dispensing, and disabled outright in dual mode once both hoppers read 0),
  and the schedule one-liner ("Next feed 07:30, three a day", no middle dots).
- **Everything else is behind the gear**: per-hopper feed (the wear-leveling/jam-workaround case),
  night vision / status LED / microphone, volume, the Petkit cloud switch (tap-twice confirm — it
  opens/closes an external pathway), Wi-Fi and desiccant detail, before/after dish photos and the
  speaker when the integration ships them, and a link to the device page. Set `settings_hash` /
  `schedule_hash` and a dashboard-level Bubble Card pop-up takes over instead; leave them unset
  and the card stays whole with zero dashboard setup, exactly as before.
- **Colour is the host theme**, plus two fixed accents used for exactly one thing each: amber for
  feeding (feed action, dispensing state) and a fixed red for the live-video dot only — never
  reused for errors, which use the theme's own `--error-color`. The cat palette (four colours,
  assigned by each cat's stable `color` slot) is what every avatar/monogram draws from, on the
  hero, the timeline and the cats card alike.
- **Degrades honestly.** A camera-less device shows "No camera on this device," not a blank box.
  An unreachable agent shows "Feeder unreachable — check that kibbled is running" in the status
  overlay and disables the feed controls (the persisted portion amount still shows — it's
  HA-local `RestoreEntity` state, not device-backed, per `number.py`). Entities the integration
  hasn't shipped yet are resolved defensively and simply don't render when absent.

### Timeline

One calm list, scrolling inside its own bounded rail by default, newest first, grouped into day
buckets ("Today", "Yesterday", then a weekday and date) with older pages loading automatically
as you scroll near the bottom -- no "Show more" button. Every row shows a fixed-size photo and a
short line: "Pancake ate", "Kitty came by", "Fed 3 portions from hopper 1" -- never a raw class
string, a guessed name, or a confidence number. A meal or a feed with both a before and an after
photo shows them as a compact pair right in the row (cat photo first for a meal). Consecutive
sightings of the same
cat within five minutes collapse into one row with a count. Tapping any row opens a fuller
sheet: the scene photo and the individual photos captured for that visit, each tagged with
what it teaches ("Both cats", "Not a cat", or a dimmed "Not used"). Tapping a photo opens it
with the same answers as the review screen (a cat's name, "Both in this photo", "Not a cat",
"Don't use", and Undo), saved through the answer outbox described in `DESIGN.md`; a two-cat
meal the server cannot settle asks "Who ate?" right in the sheet.
Live subscription keeps the list current without polling.

Two cats at the feeder together (the integration splits one feeder session into one row per
cat, `docs/42-multi-cat.md` in the `kibble` repo) collapse back into one row: "Kitty and Pancake
ate", each name in its own colour and a two-colour rail dot. The sheet always shows the whole
session. The sheet no longer names a visit as a whole: each photo is answered on its own, and
"Who ate?" (one tap per cat, "Skip" allowed) appears only when the server says a two-cat meal
needs it. Photos are grouped per cat once there are two.

### Cats

Enrolled cats up top: avatar, when last seen, meals today, how many photos are trained, and
leave-one-out accuracy once there are enough samples to measure it. Below that, a "Check photos"
button opens the review screen (`DESIGN.md`, "Checking photos"): one photo at a time, one tap to
answer, answers kept safe and sent in order even if the connection drops, and a live line about
what Kibble is learning from them ("12 answers saved, learning 340 of 1,400 visits"), with a
short dismissible summary once a learning pass finishes. "View training" under a cat's menu
opens its own paged photo grid, each photo
removable — collapsed by default, which is what keeps the card from ever rendering hundreds of
tiles at once. A storage line at the bottom reads the actual usage and retention window ("Using
184 MB, keeping 14 days"), plus the feeder's own transient buffer when the daemon reports it. Add
or delete a cat from the header; deleting is a tap-twice confirm — it drops every labelled sample.

### Feeder card: alert strip

When the integration's Problem sensor (`binary_sensor.<feeder>_problem`, resolved by its
`feeder_problem` translation key) is on, the feeder card shows a strip above the video with one
plain sentence per alert in its `alerts` attribute: the feeder is running its backup software
(`fallback_mode`), a scheduled meal was not dispensed (`meal_missed`) or came out short
(`meal_short`). The meal sentences name the meal and its portions from the sensor's `meals`
attribute. A **Clear** button (the `feeder_clear_alerts` button entity) appears only while a missed
or short meal is showing; the backup-software alert clears itself when the feeder is back. The strip
is text only: feeding stays on the **Hold to feed** control, which keeps its hold as the
confirmation. The fountain card's own banner also knows `fallback_mode`. Both are hidden while the
sensor is off or does not exist.

Harness: `?card=hero&alert=fallback|missed|short|all` turns the strip on with the same attribute
shape the integration sends.

### Timeline: rows with no picture

A closed visit or meal with no cat **and** no picture at all (no crop, scene, before/after or
stored sample) cannot be answered, so the timeline shows it as a plain "A visit" / "A meal" /
"A drink" with no "Who was here?" prompt. A row that has a picture still asks.

### Fountain card: automatic care

`kibble-fountain-card` shows Founty's automatic care in its settings drawer (the gear): an
"Automatic care" section above the water-level calibration with Auto refill, Auto flush (interval
and Gentle/Standard/Turbo strength), Auto water change, Quiet hours (From/Until), the on/off
rhythm for **Intermittent** flow, and Beeps. Each row has a one-line status ("Next flush
Tue 03:10", "Waiting for the cat to leave"). A row whose entity does not exist is hidden; one that
is unavailable is greyed with "Not available right now". Firmware alerts show as a banner on the
card with a **Clear** button. Rows resolve by `translation_key` (the dedicated sensor first, then
the `fountain_activity` attributes `processor_temperature_c`, `supply_voltage_v`, `firmware`), so
renaming an entity in HA changes nothing.

One settings screen: set `settings_hash` (e.g. `#fountain-settings`) and the gear **and every tank
tap** open that Bubble Card pop-up; the built-in drawer below only opens when `settings_hash` is
not set. The pop-up's "Detection areas" row can navigate to `detection_areas_hash` (default
`#detection-areas`), which opens the camera detection-areas dialog on the fountain card. Quiet
hours From/Until are the integration's two `time` entities (`fountain_quiet_from` /
`fountain_quiet_until`), written with `time.set_value`.

The drawer is a bottom/side sheet that goes full width at 600px and below, respects the device's
safe areas (notch, home bar), scrolls inside itself, and keeps every tap target at 44px or more.
Sections collapse; focus is trapped while it is open and Escape closes it.

Harness page `fountain.html` extras: scenarios `care_idle`, `care_waiting`, `care_alert`,
`care_long`, `care_missing`; params `open=settings`, `width` (320/360/390/412/768/desktop),
`theme`, and `notch=1` (simulates a 47px top and 34px bottom safe area).

## Schedule

The same expanded schedule is also the standalone `kibble-schedule-card` (config above): put it
in the dashboard pop-up that `schedule_hash` points at and the pop-up shows exactly what the
hero's own expanded line would. Both are Kibble's own editor (`kibble-schedule-editor`), the same
in either hopper mode: each feed shows its time, its amount and an on/paused switch; tap a feed to
edit its time and amount, remove it (with a confirm step) or skip its next few feeds; "Add feed"
adds one. Writes use `kibble.schedule_add` (add), `kibble.schedule_set` (edit: the whole table,
every other entry passed through unchanged with its id), `kibble.schedule_remove`,
`kibble.schedule_set_enabled` and `kibble.schedule_skip`; a refused call (for example
`enable_schedule_writes` off) shows its message above the list.

**Divider in (two foods):** each feed has an amount per hopper, named after its food (0 to 20
portions, at least one above zero), so "kibble only" is possible.

**Divider out (one bin):** each feed has one portions stepper (1 to 20), named after hopper 1's
food or "Portions", and its row reads "3 portions". It is written as hopper 1 = the amount,
hopper 2 = 0, the split the feeder serves exactly once (the same split the integration keeps when
the divider switch is flipped).

## Development

```sh
bun install
bun run typecheck        # src/ + dev/, browser DOM lib only
bun run typecheck:test    # test/ + src/lib/, with bun-types for bun:test
bun test                  # pure-logic unit tests: entity resolution, entry_id, schedule math,
                           # feeding state, relative time, WS watch keys, cat colours, image
                           # cache reference counting, WS paging (timeline/review/training),
                           # timeline title/duration/grouping rules, storage formatting, crop
                           # caption derivation and per-photo/event label requests
bun run build              # dist/kibble-card.js, minified, all four cards + Lit bundled in
```

### Local visual harness

No real Home Assistant needed — `dev/` renders any of the cards against a mock `hass`
built from fixtures matching the live entity and `kibble/*` WS models, with a `callService` /
`callWS` that actually mutates the mock state (labelling a crop really moves it into a cat's
gallery, with a matching `hass` reassignment so the UI updates live) so clicking around behaves
like the real thing.

```sh
bun run harness   # builds both bundles, serves dev/ at http://localhost:4173
```

Then open `http://localhost:4173/?card=hero&scenario=idle&theme=light&width=480` — query params:
`card` (`hero` | `timeline` | `cats` | `schedule`, default `hero`), `scenario` (`idle` | `dispensing` |
`unreachable`, hero only), `theme` (`light` | `dark`), `width`, `height` (omit for natural content
height; set both for a fixed kiosk-panel box), `name` (optional label, all cards), `settings_hash`
/ `schedule_hash` (hero), `limit` (timeline), and (hero, schedule) `schedule` (`divider` | `mixed`: the
schedule table shown; `divider` is the default, 00:00 and 12:00 at 0 + 3 portions) and
`schedule_fail=1` (every `kibble.schedule_*` call is refused, to see the editor's error line).
The harness records each service call on `window.__kibbleCalls`.
