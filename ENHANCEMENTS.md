# Future Enhancements

1. Weight progression guidance / strength training with heavier, shorter sets
2. Exercise illustrations during workout timer — animate the movements instead of showing a static pose. **Approach approved** (prototype: `future-enhancements/swing-timer-prototype.html`). Technique: 2 poses (movement start → end) as `<g>` groups in one SVG, CSS opacity crossfade on a ~1.4s loop with short holds at each extreme; keep feet/limb lengths identical across poses so it reads as one figure moving.
   - Progress: all 10 remaining exercises animated (goblet, press, row, turkish, plank, deadlift, lunge, farmer, curl, glute bridge) — prototype: `future-enhancements/exercise-animations-prototype.html`. Isometric holds (plank, farmer carry) use a subtle micro-movement; lunge uses a 3-pose sequence.
   - Next steps:
     - [ ] **Refine the Lunge animation** — currently good-enough as a side-profile 3-pose, but the back-knee depth / step timing could be tightened.
     - [ ] **Refine the Bent-Over Row animation** — side-view torso tilt and single-leg pose are good-enough for now; revisit the hinge/arch proportions.
     - [ ] Consider a 3rd mid-pose on any other 2-pose card that ghosts at the crossfade midpoint (turkish get-up was the main candidate).
     - [ ] Wire into the workout-timer display, keyed off the current exercise; fall back to the existing static SVG if no animation exists.
     - [ ] Verify performance on mobile with the animation looping for the full timer duration.
   - Source art: 11 static stick-figure SVGs in `illustrations/` (orange KB/equipment accent).
3. ~~Links to external exercise videos~~ DONE — "Watch form videos" button in the timer's tap-for-details panel opens a YouTube search for the exercise (`exerciseVideoUrl()`), so there are no per-exercise links to maintain
4. User-suggested exercises for the database
5. Better spacing/positioning for the remove (red X) button in workout item rows — tried absolute top-right but felt off, reverted to inline. Needs a better approach.
6. Workout quality scoring — measure muscle balance (push/pull ratio, anterior/posterior coverage), flag gaps, grade overall workout quality with suggestions to improve
7. Insights: Show muscle imbalances — flag if certain muscle groups are consistently underworked across logged workouts
8. ~~Manual Build — sort option for exercise list (alphabetical, by category, by difficulty)~~ DONE — sort dropdown added
9. ~~Manual Build — highlight favorite/saved exercises in the exercise picker~~ DONE — tap the star on any exercise to favorite it (`settings.favoriteExercises`, synced with settings); favorites float to the top under every sort. Exercises that appear in a saved workout get a "Saved" badge
10. ~~Manual Build — auto-sort exercises by equipment type (KB vs. mat/bodyweight)~~ DONE — included in sort dropdown as "Sort: Equipment"
11. Nested kettlebell SVG in Settings — refine the kettlebell silhouette shape and improve tap targets for easier interaction on mobile
12. ~~Workout of the Week — curated/featured workout that rotates weekly~~ DONE — `WEEKLY_WORKOUTS` + `renderWorkoutOfTheWeek()` card with a Load button
13. ~~Revamp muscle activation diagrams — "lit from within" glow (front + back)~~ **DONE & INTEGRATED** — glowing front + back diagrams live in `index.html`. Hand-coded inline SVG (kept the tap-a-muscle interactivity), per-muscle radial-gradient fills + `feGaussianBlur` bloom driven by the app's existing `.active-primary` / `.active-secondary` classes (CSS remap in `style.css`; `app.js` untouched). Source prototype: `future-enhancements/muscle-glow-prototype.html`.
   - Remaining follow-up (optional, deferred):
     - [ ] **Mobile perf:** collapse the per-muscle `feGaussianBlur` filters into a single `<g filter>` wrapping all active regions (one filter pass instead of ~N). Deferred — the diagram only re-renders on tap / tab-open (not animating), so risk is low; revisit only if it feels slow on-device, especially the log-view heatmap where many muscles glow at once.
     - [ ] Swap the reworked SVG into `index.html`, keeping every `id` / `data-muscle` / class so `MUSCLE_MAP` in `app.js` still resolves.
14. ~~Settings — equipment inventory: add slam ball / medicine ball toggle alongside kettlebell weights, unlocking slam ball and med ball exercises in the exercise database~~ DONE — "Other Equipment" toggles in Settings
15. Affiliate links for recommended equipment (kettlebells, slam balls, mats, etc.)
16. ~~User sign-in and cloud data storage — enable accounts so workout log, saved favorites, and settings sync across devices (currently localStorage only)~~ DONE — Firebase Auth + Firestore implemented
17. ~~Improve Log page — add workout duration (track time from start to end of workout timer) and estimated calories burned per workout~~ DONE — duration is logged from the timer; calories are estimated at ~8 METs × body weight × time (new optional Body Weight setting, defaults to 75 kg) and shown in the log modal and each log row
18. Insights page — allow user to reorder/customize the layout of insight cards (Top Exercises, Weekly Volume, Muscle Coverage, Try These Next)
19. Workout queue — create a workout now and schedule it for later today or later in the week, with reminders to complete queued workouts
20. Insights charts — add toggle views for sets by muscle group, total weight moved, and total time; future integration with Apple Watch data (heart rate, calories, activity rings). Watch app mocked up — see "Visual Redesign (Forge) & Apple Watch — Next Steps" below.
21. ~~Exercise visibility by difficulty — indicate to beginner/intermediate users that more exercises exist at higher levels. One idea: in Manual Build search, show locked exercises grayed out with their difficulty badge but don't allow adding them to the workout~~ DONE — Manual Build lists exercises above your level (that you have the equipment for) in a grayed-out "More at higher levels" section with a lock icon; tapping one explains how to unlock it
22. Auth-gate the exercise database — move the EXERCISES array out of app.js and into Firestore, requiring sign-in to fetch it. Prevents the full exercise list from being downloaded by anyone who can access the site. Tradeoff: adds friction for new users browsing before creating an account; exercises are still extractable via DevTools Network tab by a signed-in user, but the bar is meaningfully higher than a public static file.
23. Design inspiration — a muscle-diagram + exercise site (great muscle diagrams and exercise content) worth drawing from for #13 (muscle diagrams) and #2 (exercise illustrations). Posted by the "websites you should know" guy. TODO: add the actual link — _placeholder, URL TBD_.


## UX Review — Nov 30, 2026

Usability pass over every tab and the core flows at phone width. Items 1–8 are implemented; 9–13 and the polish list are still open.

1. ~~**Workout timer reliability**~~ DONE — elapsed time is computed from wall-clock timestamps (no drift or stall when the phone locks / app switches; paused time excluded); Screen Wake Lock keeps the display on during workouts and stretches; a tone + vibration fires when an exercise's time allotment runs out and when rest ends. (iOS Safari doesn't support vibration, so iPhone gets the tone only; the silent switch mutes it.)
2. ~~**Safety net for destructive actions**~~ DONE — End Workout asks to confirm ("Keep going" / "End & log workout"); removing an exercise, Clear, swapping, and deleting a log entry, stretch session or saved workout all show a 5-second Undo toast.
3. ~~**Set tracking in the timer**~~ DONE — "Done set N of M" button with a rest countdown (Settings → Rest Between Sets: Off/30s/45s/1:00/1:30/2:00, default 1:00); exercises auto-advance after the last set; circuit mode uses "Done round". The log screen is prefilled with the sets actually completed and every exercise's sets/reps/weight is editable; exercises with 0 sets aren't logged. Saving to Saved Workouts still stores the full planned workout as the template.
4. ~~**First-visit stretch pop-up**~~ DONE — the "Loosen up first?" prompt only appears on return visits; after logging a workout the app offers the Post-Workout Cooldown instead. Setting renamed "Stretch suggestions". Quick Reset subtitle no longer repeats the time.
5. ~~**New user has no weight**~~ DONE — Generate shows "Which kettlebell are you using?" with tappable weights when none is set (also fills any "—" weights in the current workout); afterwards a compact "Kettlebell: 35 lb · Change" line.
6. ~~**Star means four things**~~ DONE — saved workouts use a bookmark icon and the word "Saved" everywhere (nav, log screen "Add to Saved Workouts", Log/Muscles "Saved" filter, log entries); the star is now only for favorite exercises.
7. ~~**Six bottom tabs**~~ DONE — Muscles removed from the tab bar; reach it via "View Muscles" on Build or "Tap muscles for details" on Insights → Muscle Coverage (opens This Week). Build stays highlighted while it's open.
8. ~~**Build screen hierarchy**~~ DONE — Workout of the Week hides once a workout is loaded; the Generate/Manual selection is a solid accent fill; each workout row has a "⇄ Swap" link that replaces the exercise with a similar one (same equipment, overlapping primary muscles).
9. Workout rows are visually loud — every row ends in a bright red ✕ (see #5 above). Try swipe-to-delete or a quieter icon.
10. Log cards are mostly buttons — make the card tappable for details/actions; add a summary at the top (workouts this week, streak).
11. Muscles view with no current workout shows a blank grey figure — default to "This Week" or explain; filter pills wrap to two rows.
12. Settings — long modal with Done only at the bottom; "Stretch suggestions" uses a native checkbox while equipment uses On/Off toggles; nested-kettlebell picker is hard to read (see #11 above).
13. Insights chart — "3w" bar labels are ambiguous; y-axis ticks (11/23/34/45) are odd.

Polish:
- [ ] Manual workouts are timed against Generate's duration setting (20 min by default) without saying so.
- [ ] Stretch routine titles are blue and read like links.
- [ ] Accessibility: many tappable `div`s (Sets/Reps/Wt boxes, exercise rows, equipment toggles) aren't buttons; lots of 11px grey helper text.


## Visual Redesign (Forge) & Apple Watch — Next Steps (Dec 1, 2026)

Design canvas (private — share from its Share menu): https://claude.ai/artifact/KuaR9q6cxBSivSAdi7aBRF
- **Directions** page: three looks explored — A · Forge (chosen), B · Studio, C · Pulse.
- **Forge flow** page: all 20 phone screens + tab bar in Forge, current features only, with an independent UX review's fixes applied.
- **Apple Watch** page: 19 watch screens — generate with defaults, saved workouts, phone-free workout (Done set / rest / controls / summary), stretch-first prompt, stretch-only mode.

### Decisions (made Dec 1, 2026)
1. **Studio pieces → Forge: yes.** Rest countdown is a progress ring and sets are numbered circles (✓ / current / upcoming) on phone and watch. Done on the canvas.
   - Pulse ideas parked as future enhancements: "Suggested next" card (pairs with #7), weekly goal rings, "Last time: 3 × 12 @ 35 lb" reminder, up-next list in the timer.
2. **Watch stretch prompt: its own watch setting** ("Stretch before workouts" in watch Settings, independent of the phone's "Stretch suggestions"). Watch Settings screen added (also holds rest time and kettlebell weight for the watch-only v1).
3. **Keep all three redesign behavior changes:** "Added" in Manual (no duplicates), Sign in/out in Settings, Delete in a ⋯ menu on Log entries.
4. **Watch scope: full vision, labeled.** v1 = watch-only (generate, run, stretch, save to Apple Health). Later = iPhone companion app for Saved workouts and syncing into the phone Log. The watch never signs in itself — it uses the iPhone app's account.
5. **Free Apple ID (Personal Team) is enough for v1** — Apple's capability tables list HealthKit, Background modes and App groups for the free tier. Limits: reinstall every 7 days, max 3 own apps per device. User has a Mac.

### Next steps (pick an order)
- [ ] **Build Forge into the app** — staged so each step can be checked on the phone: design tokens + fonts → Build/Generate → workout timer → Log/Saved → Insights/Muscles → Stretch → Settings.
- [x] **Refine mockups** — decisions 1–4 applied on the canvas.
- [ ] **Apple Health bridge (step 0)** — "Save to Apple Health" via an iOS Shortcut; no App Store needed. See #20.
- [ ] **Build the watch app v1 on the user's Mac** (Xcode + free Personal Team; Claude builds via Remote Control on the Mac). Setup: Xcode, Apple ID in Xcode → Accounts, Developer Mode on iPhone + watch.
- [ ] Later: iPhone companion app (Saved workouts + Log sync for the watch); $99/yr program only if the 7-day reinstall gets annoying or TestFlight is wanted.

---

## Enhancement #16 — Implementation Plan: Firebase Auth + Firestore

### Why Firebase
- CDN script tags only — no build tools, fits single-HTML-file architecture
- Firebase Auth gives Google Sign-In (one tap on mobile), Apple Sign-In can be added later
- Firestore is document-based NoSQL — maps directly onto existing localStorage data shapes
- Free tier is generous (50k reads/day, 20k writes/day, 1 GiB) — more than enough
- Built-in offline persistence and real-time cross-device sync
- No server to manage

### Firestore Data Architecture

```
users/
  {uid}/
    settings/
      preferences              ← single doc
        unit: "kg" | "lb"
        difficulty: "beginner" | "intermediate" | "advanced"
        owned: [8, 12, 16, 20]
        preferred: 16

    logs/
      {logId}                  ← one doc per workout log
        date: "2026-02-14"
        notes: "Felt strong"
        starred: true
        savedId: "abc123" | null
        exercises: [{ id, name, sets, reps, weight, primary, secondary }]

    saved/
      {savedId}                ← one doc per saved workout template
        name: "Push Day"
        notes: "..."
        created: "2026-02-14"
        exercises: [{ id, name, sets, reps, weight, primary, secondary }]
```

### Current localStorage Keys (to migrate)
- `kf_logs` → `users/{uid}/logs/` collection
- `kf_saved` → `users/{uid}/saved/` collection
- `kf_settings` → `users/{uid}/settings/preferences` document

### Implementation Steps
1. Add Firebase SDK scripts (core, auth, firestore) via CDN
2. Add Firebase config object (project ID, API key, etc.)
3. Add sign-in/sign-out UI in Settings tab
4. Replace `getWorkoutLogs()` / `saveWorkoutLogs()` / `getSavedWorkouts()` / `saveSavedWorkouts()` / `getSettings()` with Firestore read/write equivalents
5. One-time localStorage → Firestore migration on first sign-in
6. Firestore security rules: users can only read/write their own `users/{uid}/` subtree
7. Enable Firestore offline persistence (`enablePersistence()`) for offline-first behavior

### Design Decisions
- **Auth:** Google Sign-In first, Apple Sign-In later if needed
- **IDs:** Existing `Date.now().toString(36)` IDs work as Firestore doc IDs
- **Offline:** Firestore offline persistence keeps app working without internet, syncs on reconnect
- **Conflicts:** Last-write-wins for settings; logs/saved are append-mostly so conflicts are unlikely
- **Exercise database:** Stays client-side (static reference data, not user data)
