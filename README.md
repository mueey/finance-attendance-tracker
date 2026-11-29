# Trackerist 4.8.1 — Unified Finance Ledger & Structural Cleanup

Current release: Bootstrap 5.3.6 is the primary UI framework for layout, forms, cards, tables, navigation, modals, offcanvas menus, collapses, and toast notifications. JavaScript remains modular and is used for application logic such as attendance calculations, local storage, finance rules, schedules, OCR, and event handling. The app is not a single monolithic JavaScript file. See [Bootstrap architecture](BOOTSTRAP-ARCHITECTURE.md) and the consolidated [CHANGELOG](CHANGELOG.md).

Trackerist 4.1 personalization and Academic Productivity features are retained: customize your student profile and dashboard widgets, organize assignments/exams/projects, build weekly study plans, and track focused or manually logged study sessions.

## Credits by mue

**Original idea and system owner (project credit): mue.** This attribution appears on the sign-in/create-account screen, dashboard footer, and an offline-accessible [Credits & Attribution page](credits.html). The repository referenced by the project is https://github.com/mueey/trackerist. Third-party Bootstrap/Bootstrap Icons acknowledgments remain in `LICENSE-THIRD-PARTY.md`. Attribution is not, by itself, legal evidence of ownership.

**Update from 3.5:** Back up your data, replace the app files in your GitHub Pages branch, and refresh the website online so `credits.html` is cached for offline viewing. The login, Remember Me, schedules, attendance, and financial records have not been modified.

---

# Trackerist 3.5 — Remember Me & Privacy Link Cleanup

**New in 3.5:** The sign-in card now offers **Remember me on this device for 30 days**. When selected during account creation or sign-in, Trackerist uses a local remembered-session marker to reopen the dashboard without another password entry for up to 30 days. Without the checkbox, it uses `sessionStorage` for the tab's session if the browser allows it; some browsers may restore tabs and their sessions after a restart. **Log out** always clears the saved session markers. Changing the local account password invalidates markers made with the old password and refreshes your current sign-in setting. Your plaintext password is not saved.

**One Privacy Policy link per auth view:** There is now exactly **one Privacy Policy link** on the auth card, in its footer, for both Create Account and Sign In. The separate registration acknowledgement is required only when creating the account.

**Privacy limitation:** Remember Me is a convenience feature for a single browser/device, not secure online authentication. Attendance and payment data remain unencrypted in the same browser profile and can be accessed by people who control the device, even without the application UI login. Only check Remember Me on a trusted personal device. No remote sign-out, cloud account, or server-managed sessions are included.

**Updating GitHub Pages:** (1) Export a JSON backup in Settings. (2) Upload the contents of the `trackerist-2` directory, including the updated `index.html`, `js/app.js`, `js/features/auth.js`, `privacy.html`, and `sw.js`. (3) Commit and refresh while online so the `trackerist-v3.5.0` cache activates. (4) Test sign-in with Remember Me, refresh, logout, and sign-in without Remember Me. Existing local accounts/data are retained.

**Tests:** Run `npm test` in the project directory. Test on your own phone/browser for installation and reload behavior because mobile background/PWA storage policies differ.

---

**New in 3.3:** [Scan Schedule camera/photo import & OCR setup](./README-SCAN-SCHEDULE.md). Read the browser support notes before using on GitHub Pages.

---

# Trackerist 3.2 — Academic Attendance Health & Privacy Policy

## New in Trackerist 3.2

**Classes no longer have a fine rate.** The Fine Rate field appears and is required **only for Special Events**. Automatic fines are calculated exclusively from event AM In / AM Out / PM In / PM Out slots marked **Absent**. Academic class absences remain in attendance history but generate **no automatic fines**. Manual fine/waiver adjustments remain available as separate user-entered ledger entries. Imported academic course `fineRate` values are normalized to zero. **Important upgrade effect:** previously auto-assessed class absence fines will disappear from calculated financial totals; existing payments are kept, so a previously paid class fine may now appear as a credit. Make a JSON backup and review your ledger after updating.

**Overall Dashboard Attendance Health is academic-class-only.** The top **Academic attendance rate**, **Class absences**, circular **Attendance health** gauge, target projection, and per-course health indicators count only academic classes. Events still appear in today's schedule, calendar, attendance logs, Fines & Absences, and the separate **Semester Attendance Summary** (which continues to report both classes and event slots). Events remain included in the semester summary unless filtered in a future version.

**Privacy Policy page before account creation.** On the local **Create Account** card, users can open `privacy.html` and must acknowledge having read it before setting up their account; the policy link also appears on the sign-in card and in Settings. The notice documents local browser storage, salted password verifier, offline caching, lack of data encryption, backup exports, local deletion, and possible hosting-provider request logs. It is cached for offline access. **This is a draft application notice and is not legal certification.** If you deploy the app for other users, review the notice for your actual hosting and data handling, add an operator identity and contact method, and obtain appropriate legal review.

**Updating from 3.1 on GitHub Pages:** (1) Download a JSON backup from Settings **before** updating. (2) Upload all project contents, including `privacy.html`, updated `sw.js`, and `js/`. (3) Commit and reload while online until the new `trackerist-v3.2.0` service-worker cache is active. (4) Recheck event fines, old class balances, login/Privacy Policy, and the class-only attendance circle. Keep the same GitHub Pages origin to preserve browser-local records.

**Testing:** Run `npm test` for the automated suite (89 tests in this release). The actual browser login-to-save click-through was not completed in this environment; test it on your deployed GitHub Pages site.

---

## Previous version 3.1 — Schedule Planner, Sticky Header & Dark Mode

## New in Trackerist 3.1

**Schedule Planner:** Open **Schedule Planner** from the left sidebar or through **Courses & Events → Schedule Planner**. It organizes recurring classes by weekday and lists one-time events separately. Each course can store an optional **Class Room Number** and **Professor Name**, editable under **Courses & Events → Add/Edit course**. The new details also appear in the course directory, on scheduled calendar days, and in **Today's Schedules** on the dashboard. Room and professor are stored in the JSON backup, and older backups without these fields remain compatible.

**Sticky dashboard header:** The workspace header at the very top stays visible while scrolling the Overview and other pages. The CSS lives in `css/theme.css` for easy tracing. Mobile layouts reserve space for the floating bottom navigation.

**Working Dark Mode:** Tap the **Dark/Light** toggle in the top header, or use **Settings → Theme → Save preferences**. The change applies both the app's custom theme and Bootstrap 5.3's `data-bs-theme` so forms, tables, cards, and dialogs use the correct color scheme. The selection is stored in the existing local app state and reused after signing in/reloading. The header theme button uses the locally bundled Bootstrap Icons gear glyph; all theme assets are cached offline.

**Updating GitHub Pages:** (1) In the existing app, go to **Settings → Download JSON backup**. (2) Extract this ZIP. (3) Upload the **contents** of the downloaded project directory (not the outer folder) to the GitHub Pages repository root, replacing existing source files, including `index.html`, `css/`, `js/`, `vendor/`, and `sw.js`. (4) Commit, refresh while online, and check the new `trackerist-v3.1.0` service-worker cache activates. Do not clear your site's browser storage; it contains your attendance and financial data.

**Testing:** `npm test` runs the included tests for prior attendance, event fines, semester summaries, offline caching, planner grouping, room/professor persistence, and theme switching. Local browser end-to-end navigation could not be completed due to `ERR_BLOCKED_BY_ADMINISTRATOR` in the sandbox; test create/edit, sticky scrolling, theme toggle, and offline reload on your deployed site.

---

## Previous version 3.0

**Add Log Attendance — searchable subject/event picker:** When opening **Log attendance**, a search input and a bounded scrollable list replace the difficult native course/event dropdown. Search by name, course code, or `event`. Select an item to see the correct **class status** or **event AM In, AM Out, PM In, PM Out** fields. The selected item remains visible above the results, the list can be scrolled independently, and keyboard users can use Down/Up/Enter. The shared editor still scrolls on phones and keeps Save/Cancel available.

**Dashboard — compact semester summaries:** The **Semester Financial Summary** and **Semester Attendance Summary** are now two short launch cards, not expanded tables on the dashboard. A shared semester selector and Add/Edit/Delete controls stay visible above them. Tap either card to open its own large **Bootstrap scrollable pop-up** (full-screen on small phones), with charges/payments/fines or attendance/subject-event breakdown. The attendance popup retains its collapsible, scrollable **Subjects & Events** table, and the circular attendance percentage is retained on the compact card and in the popup. **Today's scheduled classes & events** is shown before the summary launch cards. All Bootstrap and Bootstrap Icon assets remain stored locally, with no CDN.

**No attendance/finance data format changed:** Existing saved records, fines, payments, local account, and selected semester are retained when serving from the same origin. Before replacing files, export **Settings → Backup JSON** and keep the archive safe. Clear browser storage only if you intentionally want to delete your data.

**Test coverage:** `npm test` runs 80 automated checks. The static mobile layout and pop-up scrolling were checked in Chromium at 320×460, 390×640, 768×850, and 1280×800. Full browser navigation from login to saving attendance could not be completed because the sandbox blocks navigation to local test servers; test this workflow after deploying.

### Quick mobile acceptance test

1. Make a JSON backup in Settings. Upgrade by copying the **contents** of `trackerist-2/` to your GitHub Pages repository root, including `index.html`, `sw.js`, `css/`, `js/`, and `vendor/`. Commit, refresh while online, and reopen the site so the v3.0 service worker cache activates.
2. Go to **Attendance → Log attendance**. Type a portion of an event name or code into the search field. Scroll the results, tap the event, and confirm all four AM/PM status controls appear. Mark one Absent and check its fine preview before saving.
3. Visit **Dashboard**, choose a semester, tap **Semester Financial Summary** and **Semester Attendance Summary**, and scroll inside each popup. Expand **Subjects & Events**; the list scrolls independently. Close using Done/X.
4. Log out/reload, sign back in, and check that saved records persist. Test the installed PWA offline after it has received the new cache.

---

## Version 2.8 — Dashboard overview and circular attendance charts

- Moved **Financial Snapshot** and **Attendance Health** above the **Semester Financial Summary**, below the four overview metrics. The financial snapshot shows all-time finance totals; Attendance Health shows academic-class attendance only; the semester selector continues to filter the two semester summaries below.
- Replaced the **overall attendance horizontal target bar** with an SVG circular attendance gauge. The outer marker indicates the minimum attendance target set in Settings; status and target percentage remain clearly labeled.
- Replaced the **Semester Attendance Summary** attendance-rate progress bar with a circular gauge, preserving the existing semester attendance formula and empty-data display (—, not 0%).
- Circular indicators are accessible, mobile responsive, dark-mode friendly, and offline (no remote chart libraries).
- No changes to records, calculations, login, fines, payments, or attendance logging.

## Version 2.7 — Floating mobile navigation and English-only interface

- On phone/tablet screens (under 992px), the 5-item bottom navigation now floats in a rounded, elevated pill with safe-area spacing and a reserved content buffer. It is hidden on desktop.
- Home, Logs, Calendar, Fines, More and desktop/sidebar navigation now use actual **Bootstrap Icons** glyph artwork packaged as local SVG masks. The icons display and recolor properly without internet; no third-party icon CDN is used.
- All built-in Cebuano UI terms have been replaced with English equivalents (for example, **Bills & Fees**, **Total charges**, **Total paid**). Existing user-entered data is unchanged.
- Icon artwork originates from Bootstrap Icons, distributed under the MIT license. This build extracts the icon outlines from locally installed Bootstrap Icons glyphs and includes only the selected SVGs (not font files).
- On mobile, open the **More** tab to access the remaining pages. Tap outside the drawer or press Escape to close it.


An offline-first attendance and finance tracker built with local **Bootstrap 5.3.6**, modular JavaScript files, and browser storage. Based on the ideas in [mueey/trackerist](https://github.com/mueey/trackerist); delivered as a separate downloadable project (the GitHub repository has not been overwritten).

## Installation (Windows, Mac, Linux)

1. Unzip the project and open the `trackerist-2` directory.
2. On Windows, run `run-local.bat`, or open a terminal in the extracted directory and run `python -m http.server 8000` (`py -m http.server 8000` also works on Windows).
3. Open `http://localhost:8000` in Chrome or Edge. **Do not double-click `index.html`**: browsers commonly block modules, service workers, and local authentication on `file://` URLs.
4. Create your **local username and password** (at least 8 characters). Without Remember Me, a new browser session shows **Sign In** before the dashboard. With Remember Me, the dashboard can reopen automatically for up to 30 days (unless you log out).
5. Let the service worker finish installing during the first online/local-server visit, then install the PWA through your browser's "Install app" option. The installed app's cached code and Bootstrap files work offline.

**Login is local to this browser and device.** It is not a remote/web account; it requires no internet. The app stores a random-salted, PBKDF2-SHA256-derived password verifier, but **the attendance/finance data itself is not encrypted**. Login prevents casual access through the user interface; it is not robust protection from other people with file, storage, or developer-tools access. There is currently **one local account per browser**. There is no online account recovery. Settings → Change password works if you know your old password. Data backups don't include the password. Use a trusted device and back up data regularly.

## Schedule subjects automatically

1. Open **Courses & Events → Add course / event**.
2. Enter a subject name/code (e.g. `IT101 · Programming`), optionally time and venue.
3. In **Repeat every week on**, check the meeting days (e.g. Mon, Wed, Fri).
4. Set **First day / semester start** (e.g. `2026-10-01`); optionally set a **Last day** to stop after the term ends.
5. Save. The calendar **dynamically displays** the subject on its matching weekdays between the dates. You don't need to add each date manually.
6. Open **Calendar**, click a date: classes have **Present**, **Absent**, **Excused** buttons, while events have **Set AM/PM slots**, where each slot is marked separately. You can do the same under **Today's scheduled classes** on the dashboard. Use **Edit / note** to add a reason, or mark a Holiday or event time-in/time-out.

**Important:** An unmarked scheduled class shows **Pending**, never automatic Absent. No fine is generated for a Pending class. Academic class absences never generate automatic fines; event AM/PM slots marked Absent generate event fines. One course/date can have only one attendance record; changing Absent to Excused or Present updates it instead of duplicating fines. Excused and Holiday are excluded from the attendance denominator and add no absence fine.

For single-day events, choose **Special event** and fill **One-time event date** (this overrides weekly repeat days); for a repeating event, select weekdays without a one-time event date.

Changing the meeting days and term dates updates the future calendar immediately. Existing attendance logs are retained even when you change or archive a course, and off-schedule manually logged dates still appear. Edit/restore or delete courses in **Courses & Events**.

## Included features

- **Local account:** first-time registration, sign in, logout, session gating on reload, password change.
- **Dashboard:** today's recurring classes with one-tap statuses, attendance health, dues, fines, payments, **editable semester summary**, and reports.
- **Courses / Events:** editable code/name, recurring weekdays, semester range, single event date, time, venue, fine rate, archive/restore/delete.
- **Calendar:** automatic schedule occurrences, pending/present/absent/excused/holiday indicators, selected-day editable attendance controls.
- **Attendance:** session history and editable statuses; optional AM/PM time slots for event records.
- **Fines:** automatic fine calculation, editable manual fine adjustments and waivers, corrected absence re-calculation.
- **Bills & Fees:** editable charges, deadlines, categories, notes, semester assignment, overdue tracking.
- **Payments:** fines/bill allocations, optional fine-payment semester assignment, partial payments, editable logs and remaining balances.
- **Reports:** CSV exports and JSON backup/restore (including original Trackerist backup import).
- **Offline PWA:** locally bundled CSS/JS/icons and versioned service worker cache; no CDNs.

## Accounting rules

- `Present` counts as present; `Absent` counts as absent; `Excused` and `Holiday` are not included in the attendance rate denominator. `Pending` is a calendar-only display state, **not a stored absence**.
- **Events:** Every independently marked **Absent** slot (AM In, AM Out, PM In, PM Out) incurs the event's fine rate. For example, a ₱50 event rate with three Absent slots incurs ₱150. Present / Excused slots are not fined. A full-day event marked absent in all four slots incurs four fines.
- **Academic classes:** A recorded Absent class session is tracked for attendance but is not automatically fined.
- To avoid accidental charges, events require selecting individual slot statuses in the event editor; a one-click event-wide Absent button is not used.
- Automatic fine = **current event** fine rate × number of absent event AM/PM slots. Changing the event rate recalculates older event absences; class absences are not automatically fined.
- Signed manual adjustments can add fines or waive them. Payments are separate records and are not deleted if an absence is corrected; any excess becomes credit.
- Overall due = fine assessment + bills − payments (clamped at zero; excess is shown as credit). Payments allocated to fines don't pay individual bills.

## Existing Trackerist data

This app preserves Trackerist v2 state saved under `trackerist_v2_state`. Upgrading to v2.1 preserves attendance, finances, and course records, while adding weekday/date fields. Original `courses_cal` data is migrated the first time the app runs **on the same browser origin** if v2 state does not exist. Original Trackerist backup JSON can be imported at **Settings → Restore / import JSON** even across different browser origins. It will not import old browser localStorage automatically if you run the application at a different URL/port.

**Before upgrading**, make a JSON backup from the old version. Importing a backup **replaces the current attendance and finance data** but not the local login account/password. The login account is stored separately as `trackerist_v2_local_account`.

## Project files

```text
index.html                     Sign-in screen, Bootstrap dashboard shell
css/app.css                    Desktop/theme/base styling
css/mobile.css                 Mobile navigation, adaptive cards, touch controls
vendor/                        Local Bootstrap CSS & JS (MIT)
js/app.js                      Entry point, login gate, navigation
js/core/schedule.js            Weekday parser and on-demand recurring occurrences
js/core/migrate.js             Data validation, v2 compatibility, legacy import
js/core/store.js               Browser persistence and change notification
js/core/finance.js             Attendance/finance calculations
js/core/event-slots.js         Event slot labels, status normalization and missed-slot units
js/core/semesters.js           Semester finance aggregation and attribution
js/core/semester-attendance.js Semester attendance and pending-schedule summaries
js/core/progress-ring.js Responsive SVG attendance progress ring
js/core/utils.js               Dates, escaping, CSV and currency helpers
js/core/course-picker.js      Searchable and scrollable course/event picker
js/core/ui.js                  Shared editors and notifications
js/core/mobile.js              Accessible mobile record-table layout
js/features/auth.js            Local sign-up/login/logout/password changes
js/features/courses.js         Subject editor and calendar schedules
js/features/calendar.js        Monthly recurring calendar and quick marks
js/features/attendance.js      Detailed attendance editor/history
js/features/dashboard.js       Daily scheduled classes and semester summary
js/features/semesters.js       Add/edit/remove semester definitions
js/features/ledger.js          Unified bills, fines, waivers, and payments
js/features/reports.js         Exports
js/features/settings.js        Preferences, backup, password change
sw.js                          Offline cache (v3.0)
manifest.webmanifest           Installable app metadata
tests/                          Automated calculation/auth/scheduling tests
```

## Tests & limitations

Use `npm test` (Node 22+) to run the included unit and module tests. They cover attendance/fine recalculation, recurring schedule rules, login/password hashing, migration, page rendering, offline asset list, and one-click day marking.

A complete browser end-to-end test could **not** run in the build environment because navigation to local addresses was blocked by the testing sandbox. However, the actual Bootstrap/CSS editor modal was loaded into headless Chromium using in-memory HTML and verified to scroll correctly at 320×460, 375×480, 390×640, 1024×650 and 1440×900 screen sizes; the header/footer remained visible and form content could scroll. This is a layout test, not a full logged-in interaction test. Please smoke-test in Chrome/Edge on your computer: create local login → add a Mon/Wed class with semester dates → see it automatically on the calendar → mark an event slot Absent and confirm the event fine → change to Excused and confirm the fine removed → logout/relogin → reopen installed PWA offline.

This is **not an encrypted or tamper-proof production system**, nor a hosted, synchronized multi-user student attendance system. A multi-user system needs a database, proper server authentication, backups and audit logs. Browser localStorage can be cleared by browser cleanup/private browsing; export backups regularly.

## Event fines introduced in v2.2

Create a JSON backup before uploading this version to GitHub Pages. Previous events with four boolean slots are migrated to explicit Present/Absent slot statuses (checked = Present, unchecked = Absent). They are now charged **one rate per Absent slot**. Older event-wide Absent records with **no** slot details retain their original **single** fine until you edit/save them as individual slots; the editor warns that such an edit can change their assessed amount. Fine payments are never automatically erased if you correct attendance.

Event slot fine example at ₱50 per slot: AM In Absent, AM Out Present, PM In Absent, PM Out Absent → **3 × ₱50 = ₱150**. Editing AM In to Excused removes that unit and adjusts total to ₱100 without generating duplicates. Changing an event's fine rate updates past automatic fines according to the new rate, just like earlier versions.

## Updating an existing GitHub Pages deployment

1. In your old Trackerist installation, open **Settings → Backup JSON** and save it in a safe place before any upgrade.
2. Extract the **Trackerist 3.0** ZIP. Upload the **contents of the inner `trackerist-2` folder**, including `index.html`, `sw.js`, `js/core/event-slots.js`, `vendor/`, and the other directories, to the repository root. Do not upload only the ZIP.
3. Commit all changed and newly added files. If Pages already deploys from `main` → `/(root)`, it should rebuild automatically.
4. When online, refresh the hosted application so the new service worker can install. Close all old Trackerist tabs and reopen; the newest assets should then be served offline.
5. If you kept the **same browser origin** (for example the same GitHub Pages URL), existing browser storage and your local login are retained. If you changed site URLs, sign up for a new local login and restore the saved JSON backup via Settings.
6. Check an event in **Calendar → Set AM/PM slots**. Confirm a Present/Absent/Excused selection and inspect **Fines & Absences** for separate per-slot fines.


## 2.3 fix — scrollable forms, fines, payments and mobile layout

- **All popup editors now scroll correctly**. This covers manual fine/waiver input, event AM/PM attendance, courses, bills and payment forms (the application uses one shared Bootstrap editor).
- **Header and Save/Cancel buttons stay visible** while the middle form content scrolls. On phones narrower than 576px, editors open in full-screen mode for easier interaction.
- The editor scroll position resets to the beginning whenever another form opens. Sidebar navigation also scrolls on short screens.
- No attendance/fine calculation, payment rules, local account, or stored data format was changed in this release.
- **Update GitHub Pages:** back up data in Settings → Download JSON backup, then replace project files including `index.html`, `css/app.css`, `js/core/ui.js`, and `sw.js` and commit. On the hosted site refresh while online to receive the new offline-cache version (`trackerist-v2.3.0`). If you still see the old layout, close old tabs and reopen after the service worker has updated.

Quick check: open **Fines & Absences → Add fine / waiver**, try the Notes field and scroll; then open **Attendance → Log attendance** for an event and scroll all the way to the bottom while keeping **Save attendance** visible. Do the same on a phone-sized screen.


## NEW in 2.4 — Semester financial summary on Dashboard

**Dashboard → Semester Financial Summary** now has a **Choose semester** selector and **+ Add / Edit / Delete** controls. The first view is **Overall · All time** so your old records immediately remain visible. To view an individual semester:

1. Click **+ Add** and enter a name (such as `1st Semester AY 2026–2027`) and your school's **actual** start/end dates; save. Do **not** assume every school uses identical semesters. The new semester is selected immediately.
2. Add more terms (e.g. 2nd Semester, Summer) with non-overlapping date ranges. You can edit or delete terms; deleting **never deletes** underlying attendance, bills, or payment records. It resets any manual semester associations to automatic matching.
3. Select a term to see **Total charges (fines and fees)**, **Total paid (credited payments)**, **Remaining balance**, **Total fines**. Also shown: other fees, fine payments, bill payments, and payments **received during that period**.
4. Billing: **Bills & Fees → Add/Edit** includes a semester field, defaulting to **Automatic · due date / creation date**; or select a specific term, useful for a bill due outside its semester.
5. Fine payments: **Payments → Record payment** includes **Fine payment semester**, defaulting to **Auto · payment date**, or select the semester the fine payment belongs to. Bill payments always follow their linked bill's semester, even if the money was collected in another semester.

**Accounting definitions (important):**
- **Semester fines** = automatic absence charges from attendance **within the selected dates**, plus manual fine adjustments/waivers dated within the range. Event charges remain *per missed AM/PM slot*. **Semester bills** = bills manually assigned to the semester or automatically identified from bill due date (fallback: creation date).
- **Total charges** = semester fines + semester bills.
- **Total paid** = fine payments explicitly assigned to the semester (otherwise attributed by payment date) + **all payments toward bills attributed to this semester, even if received later**. So it measures **amount credited toward semester obligations** rather than solely money received between its dates.
- **Remaining balance** = max(0, semester charges − payments credited); excess payments appear as credit. The separate **Payments received during these dates** amount is calculated purely from transaction dates and can differ.
- **Overall · All time** uses the same overall finance totals from previous versions. Payments outside all defined semesters remain in overall totals and may not appear under any individual semester until the term is configured or payment assigned.
- Semester definitions are stored in the existing v2 JSON backup; **previous v2 backups** still restore even without the new optional semester fields. No server, CDN or internet needed after installation.

**Updating GitHub Pages to v2.4:** Export a JSON backup from Settings first; then upload all extracted project contents to repository root, including new `js/core/semesters.js`, `js/features/semesters.js`, and updated `sw.js`. Commit and refresh your hosted app while online, then reopen it to ensure the updated PWA cache is active (`trackerist-v2.5.0`). Your existing local login and saved records are retained **only if the website origin stays the same**.


## NEW in 2.5 — Semester Attendance Summary on Dashboard

The **Dashboard** now shows **Semester Financial Summary** and **Semester Attendance Summary** together. The **Choose semester** dropdown at the top affects **both** cards, including per-subject breakdown. Add/Edit/Delete semester options let you set the exact term dates (overlapping terms are not allowed). Selecting **Overall · All time** shows all history.

- **Attendance rate** = Present units ÷ (Present units + Absent units) × 100. **Excused**, **Holiday**, and **Pending** do not lower the percentage. When no Present/Absent units have been logged, the percentage displays a dash instead of incorrectly showing 100%.
- One logged academic class date = **one attendance unit**. For events logged with individual **AM In, AM Out, PM In, PM Out**, each slot = **one unit**. A legacy event record that does not describe individual slots = **one unit**, to avoid inventing historical statuses.
- **Present / Absent / Excused** metric cards display attendance **units**, while the breakdown row explicitly shows **logged dates** and their statuses. A mixed-status event may have an Absent day status but still contain three Present slots.
- **Pending** = unlogged recurring subject/event **dates on or before today** within the selected semester, calculated from the user’s schedule without writing duplicate attendance rows. **Future sessions are never treated as pending or absent**. Archived courses retain logged history but do not generate pending dates.
- **Event slot breakdown** shows how many explicitly recorded event slots were Present, Absent, or Excused. Legacy event records are labeled separately.
- **Subjects & Events** is a Bootstrap collapsible detail panel under the semester attendance metrics. Tap to expand; scroll vertically to review longer lists and swipe sideways for columns on smaller screens. Tap again to collapse. Uses a locally stored Bootstrap Icons chevron.
- Editing or deleting an attendance log updates semester totals automatically. Event fines remain **per absent AM/PM slot**; correcting to Excused removes the associated fine. Existing financial totals and payments remain unchanged by the new attendance summary.

**Upgrade:** Back up data via Settings → JSON first. Upload all files from inside `trackerist-2` to your GitHub repository root, including `js/core/semester-attendance.js`, `js/features/dashboard.js`, `css/app.css`, and `sw.js`. Commit and reload the hosted site online; after the new `trackerist-v2.5.0` cache activates, restart the installed PWA to avoid stale files. Your existing data remains stored locally in the same browser/site origin; changing site URLs requires a backup and restore.


## NEW in 2.6 — Mobile-friendly interface

This update changes **layout and navigation only**; it does not alter your stored records or the accounting rules.

- **Mobile bottom navigation:** Home, Logs, Calendar, Fines, and More. **More** opens a scrolling side menu for Courses, Bill, Payments, Reports, Settings, and Log out (Log out remains in the header). Tapping outside or pressing Escape closes the drawer. The current page is highlighted. On desktop the standard sidebar remains.
- **Optimized for small screens:** The dashboard cards resize, long currency values wrap, and term financial/attendance summaries fit narrow phones. Buttons and inputs are easier to tap without zooming in.
- **Responsive records:** Attendance, courses, fines, bills, and payments tables appear as labeled, stacked records on phones narrower than 576px. Edit/Delete buttons and original event handlers still work. The semester per-course comparison remains horizontally swipeable for easier side-by-side reading.
- **Scrollable editors:** Full-screen mobile Log Attendance and finance popups keep the Save/Cancel buttons visible while fields scroll.
- **Auto calendar:** Seven-column calendar stays inside the phone width; dots show scheduled/pending attendance and tapping a day reveals the full list and status buttons below.
- **Offline:** New `css/mobile.css` and `js/core/mobile.js` are included in the service worker's `trackerist-v2.6.0` cache. Bootstrap is still bundled locally, with no external CDN.

**GitHub Pages upgrade:** In Settings, download a JSON backup first. Extract the ZIP and upload **all contents of the inner `trackerist-2` directory** to the repository root, especially the new `css/mobile.css`, `js/core/mobile.js`, updated `index.html`, `js/app.js`, and `sw.js`. Commit your files. Open your site while online, reload, close any old app tabs and reopen to activate the new cache. Your local data remains in the same origin/browser; if you move domains, restore the JSON backup.

**Verification:** 64 Node unit/module tests passed; headless Chromium layout checks covered dashboard widths of 320, 360, 390, 768, 1024, and 1440 pixels, phone record cards and update behavior, and scrollable form at 320×460. Full browser navigation/login save-flow could not run because the test sandbox blocks page navigation; verify on your hosted URL and device after upload.


## Trackerist 2.9 — Collapsible semester attendance details

The Semester Attendance Summary metrics and circular rate remain visible. The **Subjects & Events** row starts collapsed; tap once to expand the scrollable subject/event breakdown, then tap again to hide it. The chevron-down icon is from locally stored Bootstrap Icons (MIT license). The inner table supports touch swipes horizontally and vertical scrolling with sticky column headers. Dashboard changes and semester selection retain the current expand/collapse state while the page rerenders. No existing attendance or financial records are altered.


## Version 3.4: Daily attendance notifications and quick actions

Open **Notifications** using the bell in the top bar or the Notifications menu item.
- The notification center always lists today's scheduled subjects/events; for academic classes it has **Present**, **Absent**, and **Excused** buttons. Existing records are updated (not duplicated).
- Enable system reminders there, and allow notification permission. Choose 0–60 minutes before the scheduled class time. A class without a readable start time receives a reminder after 8:00 AM if still unlogged.
- When supported by the device and browser, the system notification displays **Mark Present** and **Mark Absent** actions for academic classes. Tapping an action opens/focuses Trackerist; **sign in if required**. The action only saves after validation of a one-use token, current day and scheduled class.
- Events are handled differently: open the AM/PM editor to select Present / Absent / Excused per slot, so notifications cannot inadvertently create event fines.
- **Limitation:** The app checks reminder times while a signed-in app page is running. GitHub Pages hosting alone does NOT support guaranteed scheduled notifications after the app/browser is completely closed. Background pushes require additional infrastructure. OS/browser support for action buttons varies: tapping the main notification opens the app as a fallback.
- Notifications are opt-in and sent locally by the browser. No cloud notification provider is used. Notification titles can reveal course names on a device lock screen; only enable on a trusted device.

### Test reminders
1. Install/load the app over HTTPS or localhost and create/sign into a local account.
2. Add an academic class scheduled **today** and leave attendance Pending.
3. Open Notifications, enable browser reminders and grant permission.
4. Click **Send test reminder for a pending class**. If system action buttons appear, choose Present/Absent and verify the saved status. On unsupported browsers, open the notification center and use its buttons.
5. Check Settings → Download JSON backup before upgrading. This release preserves existing Trackerist v2 data and adds optional notification preferences.


## Dark mode fixes in Trackerist 3.7

The theme toggle changes the Bootstrap 5.3 color mode and the app's local palette together. 
Cards, calendar cells, searchable attendance records, forms, semester popups, status chips,
notification lists, and the floating mobile navigation use high-contrast dark surfaces.
The selected theme is loaded before first paint and remains saved with your local data.
No attendance, billing, or login data schema changes are required. If deploying on GitHub
Pages, update all files including `css/theme.css`, `js/core/theme.js`, `index.html`, and
`sw.js`; open the site online once after deployment to refresh the offline cache.

## Trackerist 4.0 — Appearance customization update

Trackerist 4.0 adds persistent appearance preferences in **Settings & Backup**:

- Light, dark, and follow-device theme modes
- Five accent color palettes
- Small, medium, and large interface text
- Compact, comfortable, and spacious card layouts
- Automatic, sidebar, bottom, or combined navigation preferences
- Optional interface animation reduction

These settings are stored with the existing local application state and are included in JSON backups. Existing v2 data is normalized with safe defaults; attendance, courses, bills, fines, and payments are retained. The service-worker cache was versioned to v4.0.0 so clients install the updated local assets.

This release focuses on the customization foundation and UI preferences. It does **not** yet add cloud synchronization, AI assistance, grade/GPA tracking, or an assignment manager; those require separate product and data-model work. Cloud sync would also require a secure backend and account system.

Validation: `npm test` — 122 tests passing.


## Trackerist 4.2 — Bootstrap UI Edition

Trackerist already shipped with Bootstrap 5.3.6 in 4.1; this release makes the responsive navigation and notification feedback use Bootstrap's own JavaScript components instead of custom drawer/timer behavior:

- **Bootstrap Offcanvas:** mobile sidebar opens/closes through the Bootstrap Offcanvas API, uses Bootstrap backdrop and Escape handling, and retains accessible expanded-state and focus-return behavior. At desktop widths it becomes the regular sidebar.
- **Bootstrap Toast:** success/error feedback uses the Bootstrap Toast plugin with accessible live-region attributes and Bootstrap's built-in dismiss/autohide behavior.
- **Bootstrap-first markup:** the app shell and feature views continue to use Bootstrap grid, spacing, buttons, cards, form controls, tables, modals, progress bars, and collapse utilities. Local Bootstrap 5.3.6 assets are bundled for offline use; there are no Bootstrap CDN dependencies.
- **Modular JavaScript:** feature and core logic remains split by purpose. JavaScript is still necessary for data storage, validation, calculations, schedule rules, and user interactions; Bootstrap is a UI framework, not a replacement programming language.

**Upgrade:** Export a JSON backup first. Upload all files inside the inner `trackerist-2/` directory to the existing GitHub Pages repository root, replacing the old files. Keep the same site origin and do not clear browser storage. Open the site online once so `trackerist-v4.2.0` can install, then test the mobile sidebar, page navigation, modal forms, and notifications.

**Verification:** `npm test` runs the automated regression suite. Browser/device click-through should still be checked on the deployed site, especially responsive Offcanvas behavior on the target phone.

## Trackerist 4.1 — Personalization & Academic Productivity

Trackerist 4.1 adds a personal student profile and selectable dashboard widgets. In **Settings & Backup → Personalization & Dashboard**, set your program/course, year level or section, short academic note, and profile color. Choose which dashboard sections remain visible: Attendance Health, Financial Snapshot, Today's Schedule, Semester Summaries, Recent Attendance, Outstanding Bills, and Academic Productivity. These preferences are saved locally and included in JSON backups.

The new **Academic Productivity** workspace includes:
- Assignments, exams, projects, and personal tasks with subject links, due dates, priority, status, notes, edit, complete/reopen, and delete actions.
- Upcoming deadline list with overdue status.
- Weekly recurring study plan by weekday, time, duration, subject, and goal.
- Focus timer with 15, 25, 45, 60, and 90 minute sessions; completed sessions are saved to study history. Keep the Trackerist browser tab open while the timer runs; reloading the page interrupts the active countdown.
- Manual study-time logs, editable history, and weekly study-time summaries.

Academic productivity data is stored in the existing browser-local Trackerist state. Older v2 backups without task/study collections are still accepted and receive empty productivity collections. Existing attendance, course, semester, finance, and local login data are preserved when upgrading on the same site origin. Export a JSON backup before replacing deployed files.

**Upgrade:** Upload all files inside `trackerist-2/` to the existing GitHub Pages repository root, including the new `js/core/productivity.js` and `js/features/productivity.js`, updated `index.html`, `js/core/migrate.js`, `js/features/settings.js`, `js/features/dashboard.js`, `css/theme.css`, `privacy.html`, and `sw.js`. Open the site online once to activate service-worker cache `trackerist-v4.1.0`. Do not clear browser storage.

**Limitations:** This is a local productivity planner, not a cloud calendar or a grade/GPA management system. Focus timer progress is held in the active page; a browser reload interrupts the running countdown. Completed sessions are saved to local study history.


## Trackerist 4.8.1 — Unified Finance Ledger & Structural Cleanup
- Upload a profile photo and a dashboard banner (JPG, PNG, WebP). Images are resized/compressed in the browser and saved in local workspace settings.
- Remove either image at any time. Images are included in JSON backups.
- Set a custom theme accent color with the color picker; existing preset themes remain available.
- Profile images are limited to 8 MB before processing and stored compressed (under 900 KB each).
- Service-worker cache updated to `trackerist-v4.3.4`.

**Upgrade:** Export a JSON backup first. Upload all files inside the inner `trackerist-2/` folder to the existing repository root, keep the same site origin, and open the site online once to activate the v4.3 cache.


### Trackerist 4.3.4 — Animated profile banner

- Profile banners can now use MP4, WebM, or MOV video clips (up to 12 MB).
- Animated banners play muted, loop, and use inline playback.
- Video media is stored in IndexedDB rather than the main localStorage workspace.
- JSON backups now include the selected banner video and restore it on another browser/device.
- iPhone Live Photos should be exported as a video; direct HEIC/paired Live Photo import is not supported.

### Trackerist 4.3.6 — Attendance correction

- Correct an existing attendance record from the dashboard Recent Attendance widget or Attendance page.
- Change the subject, date, attendance status, and note without creating a second record.
- Subject changes require confirmation; duplicate course/date entries are rejected.
- Existing summaries and automatic event-slot fines recalculate from the corrected record. Payment entries remain in the ledger.
- Export a JSON backup before deploying the update.

### Trackerist 4.3.7 — Academic progress dashboard
- Added XP, level progression, study streak, completed-task count, and weekly study-time summary without achievement badges.
- XP is derived from completed tasks and study minutes; reopening tasks or changing study logs automatically recalculates it.
- The new dashboard card can be toggled in Personalization & Dashboard settings.
- See [CHANGELOG.md](CHANGELOG.md) for the XP rules and compatibility details.


### Trackerist 4.3.8 — User-uploaded progress sticker
- Users can upload their own GIF or static sticker/image for the Academic Progress card, preview it, remove/replace it, and choose left/right placement.
- GIF animation is preserved. Sticker media is stored locally in IndexedDB and included in JSON backup/restore.

### Trackerist 4.3.9 — Academic Progress button spacing
- Moved the Open productivity action below the Academic Progress title/sticker row, with dedicated spacing so it no longer crowds the uploaded sticker/GIF.
- No changes to sticker storage, upload, or backup behavior.


### Trackerist 4.4.1 — Calendar customization popup
- Moved all calendar appearance and sticker tools into a single scrollable Customize calendar modal.
- The calendar remains the main visible content; the modal is height-limited and scrollable on phones.


### Trackerist 4.4.2 — Calendar modal update fix
- Fixed the calendar customization dialog being torn down when a setting is saved.
- Calendar state now refreshes in place while the customization modal is open, preserving the dialog and its controls.
- Added regression coverage for the in-place refresh path.

## Version 4.5.0 — Uploaded Calendar Card Themes

- Removed the calendar's individual sticker upload, sticker library, and per-date sticker/note decoration controls.
- Added one **Customize calendar** modal with a user-uploaded calendar card background image and a live preview.
- Uploaded calendar card artwork is rendered with a consistent image and readable translucent date cells in both light and dark application modes.
- Calendar card theme images accept PNG, JPG, and WebP up to 700 KB and are stored locally with the existing app state and JSON backup/restore flow.
- The calendar page itself remains focused on the calendar; customization stays inside the popup.
- Service worker cache updated to `trackerist-v4.5.0-calendar-card-theme`.
