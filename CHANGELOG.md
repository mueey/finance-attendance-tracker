# Trackerist Changelog

## 4.8.1 — Dashboard & navigation refinement
- Reworked the floating mobile navigation to Home, Calendar, Search, Profile, and More; More opens the existing Bootstrap offcanvas navigation.
- Added a local global search across subjects, attendance, schedules, event fines, finance records, payments, tasks, study plans, and study sessions. Search results open the relevant Trackerist section.
- Repositioned the attendance ring to the left of the Today at a Glance card and placed Total Present / Total Absent metrics on the right; phone layouts adapt to a compact two-column card.
- Removed the duplicate Calendar quick action from the dashboard because Calendar is directly available in the floating dock.
- Refined the Profile page with profile identity, attendance/task summary tiles, and shortcuts to personalization, notifications, account security, and backups.
- Updated the offline cache version and precache list for the new search module and local icons.

## 4.8.1 — Structural cleanup
- Merged bill, fine/waiver, and payment editor logic into the unified Finance Ledger module.
- Removed the standalone bills, fines, payments, and profile adapter feature modules.
- Moved weekly timetable grouping into the Schedule Planner feature; kept it separate from productivity study plans because they represent different data.
- Consolidated historical release notes into this file.
- Updated the service-worker cache version and precache list for the cleaned module structure.
- Removed the obsolete core planner helper after moving its logic into the feature module.

Release history consolidated from the original version notes.

---

# Trackerist 4.1 — Personalization & Academic Productivity

## Personalization
- Edit the profile name, program/course, year level or section, short personal note, and profile color.
- Select which dashboard widgets appear: Attendance Health, Financial Snapshot, Today's Schedule, Semester Summaries, Recent Attendance, Outstanding Bills, and Academic Productivity.
- Personalization settings are saved locally and included in JSON backups.

## Academic Productivity
- Create and manage assignments, exams, projects, and personal tasks.
- Link a task to an academic subject, set its due date, priority, status, and notes.
- Review upcoming and overdue deadlines.
- Create recurring weekly study plans by weekday, time, duration, subject, and goal.
- Use the focus timer (15, 25, 45, 60, or 90 minutes). Completed focus sessions are saved automatically.
- Manually log, edit, and delete study sessions.
- Review completed tasks and study time for the current week.

## Data compatibility
- Existing Trackerist v2 data remains supported.
- Older v2 backups without productivity collections are accepted; empty task, plan, and study-session collections are added automatically.
- New profile, widget, task, plan, and study-session data is included in JSON backups.
- Existing attendance, fines, bills, payments, semesters, and local login are retained when the site origin stays the same.

## Important limitations
- All records remain in this browser on this device; there is no cloud sync.
- The focus timer runs in the active browser tab. Reloading the page interrupts an active countdown; completed focus sessions are saved to study history.
- This release does not include grade/GPA calculations or automated task deadline notifications.

## Upgrade
1. Download a JSON backup from Settings & Backup.
2. Extract this ZIP and upload the contents of the inner `trackerist-2` folder to the existing GitHub Pages repository root.
3. Commit the files and open the site online once so service-worker cache `trackerist-v4.1.0` can install.
4. Do not clear browser/site storage. If the site URL changes, restore the JSON backup on the new origin.

## Verification
- `npm test`: 130 tests passed.
- JavaScript syntax checks passed.
- HTML parser checks passed for the app shell, Privacy Policy, and Credits pages.
- All 64 service-worker precache files were present.
- Full browser click-through could not be completed in the build environment because Chromium navigation to the local test server was blocked (`ERR_BLOCKED_BY_ADMINISTRATOR`).

---

# Trackerist 4.2 — Bootstrap UI Edition

## What changed

- Replaced the custom mobile sidebar drawer/backdrop state with Bootstrap 5.3.6 responsive Offcanvas (`offcanvas-lg`).
- Bootstrap now manages the mobile sidebar backdrop, scroll lock, focus trap, and Escape key dismissal. Accessible expanded-state updates and focus return are retained in the app shell.
- Replaced manually timed toast removal with the Bootstrap Toast component's `show()`, autohide, dismiss button, and `hidden.bs.toast` lifecycle.
- Kept the existing Bootstrap grid, cards, form controls, tables, modals, progress bars, and Collapse components.
- Kept the application logic separated across `js/core/` and `js/features/` rather than moving everything into one JavaScript file.
- Bumped the app and offline service-worker cache to `4.2.0`.

## Bootstrap vs JavaScript

Bootstrap handles the interface and reusable UI components. JavaScript is still required for local data storage, login, attendance, fine calculations, finance, schedule generation, productivity tracking, OCR, validation, and navigation between feature pages. Bootstrap cannot replace those application functions.

## Data compatibility

No local data schema or storage key was changed in this release. Existing attendance, finances, schedules, personalization, academic productivity records, local account, and JSON backups remain compatible. Keep the same website origin to retain browser-local data.

## Upgrade

1. Export a JSON backup from Settings & Backup.
2. Extract this ZIP and open the inner `trackerist-2/` folder.
3. Upload the contents of that folder to the existing GitHub Pages repository root, replacing the old files.
4. Keep the same GitHub Pages URL and do not clear site storage.
5. Open the website online once to install the `trackerist-v4.2.0` offline cache.
6. Test the mobile sidebar, desktop sidebar, navigation, editor modals, and success/error notifications.

## Automated verification

Run `npm test` from the project folder. The suite includes regression checks for the existing attendance, finance, schedule, productivity, personalization, backup, and offline behaviors, plus Bootstrap asset, Offcanvas, and Toast integration.

---

# Trackerist 4.3 — Profile & Theme Personalization

- Added profile photo upload, preview, and remove controls.
- Added dashboard banner upload, preview, and remove controls.
- Added custom accent color picker alongside existing theme presets.
- Images are validated by MIME type, resized and JPEG-compressed client-side, then stored locally.
- Profile media and custom accent color are preserved in JSON backups/restores.
- Existing v2 backups migrate safely with empty profile media and default accent color.
- Updated service-worker cache to `trackerist-v4.3.0`.

---

# Trackerist 4.3 — Dashboard Header Cleanup

This is a small maintenance update within the Trackerist 4.3 release.

## Change
- Removed sticky positioning from the top workspace navigation/header. It now scrolls away naturally with the dashboard content, leaving more visual space while scrolling.
- Preserved the existing mobile navigation, sidebar, profile photo and banner uploads, theme customization, and academic productivity features.
- Updated the service-worker cache name so installed copies can load the revised stylesheet.

## Validation
Run `npm test` from this folder.

---

# Trackerist 4.3.2 — Header cleanup

- Removed the duplicate “Log attendance” action from the top header.
- Kept the dashboard “New attendance” action and connected it directly to the attendance editor.
- Attendance page logging controls and mobile navigation remain unchanged.
- Bumped the service-worker cache name so installed copies can receive the updated interface.

---

# Trackerist 4.3.3 — Profile photo & banner personalization

- Carries forward the 4.3.2 dashboard cleanup, including removal of the duplicate header attendance action.
- Includes profile picture upload (JPG, PNG, WebP), local image resizing/compression, preview, and remove control.
- Includes profile banner upload with preview and remove control; the banner is displayed on the dashboard profile card.
- Profile image and banner are saved in the local workspace and included in JSON backup/restore.
- Preserves Bootstrap UI, theme customization, academic productivity tools, and existing attendance/finance data structure.
- Updated the service-worker cache to `trackerist-v4.3.3-profile-media`.

---

# Trackerist 4.3.4 — Animated profile banner

- Added animated profile banners using MP4, WebM, and MOV video uploads (12 MB maximum).
- Dashboard banner video is muted, looping, inline, and autoplay-enabled where browser policy permits.
- Added local IndexedDB storage for banner video to avoid placing large video blobs in localStorage.
- JSON export/import now carries the banner video for backup and restore.
- Existing static profile banner images and profile picture remain supported.
- iPhone Live Photos must be exported as a video; direct HEIC Live Photo import is not supported.

---

# Trackerist 4.3.5 — Clean Dashboard & Personalization

## Dashboard shell
- Removed the entire app top header so the dashboard opens directly into Overview.
- Moved theme switching and Log out into the sidebar utility area so both remain accessible on desktop and mobile.
- Kept mobile navigation through the floating bottom navigation's More control, which opens the Bootstrap Offcanvas sidebar.

## Profile banner
- Combined static banner image and animated banner video into one Profile banner file picker.
- The picker accepts JPG, PNG, WebP, MP4, WebM, and MOV; the existing image/video size limits and preview behavior remain.
- Selecting an image replaces an existing video; selecting a video replaces an existing image.

## Dashboard widget personalization
- Replaced checkbox controls with tappable widget-name buttons.
- Each widget button has an accessible pressed state and clear selected styling.
- Widget choices still save to the existing dashboardWidgets settings and are included in JSON backup/restore.

## Verification
- `npm test`: 147 passed, 0 failed.
- JavaScript syntax, HTML parsing, service-worker precache paths, and ZIP integrity checked.
- Manual browser/device interaction testing was not completed in this build environment.

---

# Trackerist 4.3.6 — Attendance Correction

## Added
- Correct an existing attendance entry by changing its subject, date, status, or note.
- The dashboard Recent Attendance widget now has a Correct action for each listed record.
- Attendance page actions are labelled Correct to make the correction workflow easier to find.
- Changing the subject prompts for confirmation before applying the correction.
- Existing attendance records are updated in place; duplicate course/date records are rejected.
- Attendance summaries and automatically calculated event fines are recalculated from the corrected record by the existing finance and reporting logic.

## Data safety
- Existing payments remain in the payment ledger.
- Academic class absences remain separate from event fines.
- Export a JSON backup before replacing the deployed project files.

---

# Trackerist 4.3.7 — Academic Progress Dashboard

## Added
- Academic Progress dashboard card, without achievement badges or a badge collection.
- Total XP, current level, progress to the next level, current study streak, completed task count, and current-week study time.
- The card can be shown or hidden from Settings → Personalization & Dashboard → Dashboard widgets.
- XP is derived from existing completed academic tasks and study-session minutes, not stored as a mutable balance. This avoids duplicate XP when the dashboard rerenders.

## XP rules
- Completed assignment: 30 XP
- Completed project: 50 XP
- Completed exam: 20 XP
- Completed personal task: 15 XP
- Every 25 accumulated study minutes: 15 XP
- Study streak counts consecutive calendar days with at least one logged study session. A streak remains current if the last session was today or yesterday.

Reopening a completed task removes its task XP automatically. Editing or deleting a study session updates study XP and streak from the remaining records. Attendance marks do not grant XP.

## Compatibility
- Existing v2 backups remain compatible. Older widget preferences default the new Academic progress & XP widget to visible.
- No separate XP balance is stored; the dashboard is calculated from tasks and study logs already included in JSON backups.
- Offline cache updated to `trackerist-v4.3.7-academic-progress`.

---

# Trackerist 4.3.8 — User-uploaded Progress Sticker

- Users can upload their own animated GIF or static sticker/image for the Academic Progress card. No preset characters are forced or bundled as choices.
- Supported uploads: GIF, PNG, JPG/JPEG, and WebP; maximum 5 MB. GIF files are stored as-is so animation is preserved.
- Users can preview, replace, remove, and position their sticker on the left or right of the Academic Progress heading.
- Sticker media is stored locally in IndexedDB and is included in JSON backup/restore.
- Existing profile banner video, profile photo, theme, dashboard, academic progress, attendance, and finance features are retained.
- Service worker cache updated for 4.3.8.

---

# Trackerist 4.3.9 — Academic Progress Button Spacing

- Moved the **Open productivity** button onto its own row below the Academic Progress heading/sticker row.
- Added vertical separation so the button no longer sits directly beside or crowded against the user-uploaded sticker/GIF.
- Preserved the existing sticker upload, positioning, animation, storage, and backup behavior.

## Upgrade
Export a JSON backup first, then replace the existing app files with the contents of this release ZIP. Open the site online once so the updated service worker cache can install.

---

# Trackerist 4.4.0 — Calendar customization

- Added calendar appearance presets: Classic, Lavender Dream, Soft Rose, Fresh Mint, and Midnight.
- Added custom calendar background and accent color controls.
- Added user-uploaded PNG, JPG, WebP, and GIF date stickers.
- Added per-date stickers and short notes, with a live preview before applying.
- Added sticker library management and safe removal of stickers already used on dates.
- Calendar customization is stored with workspace settings and preserved in JSON backup/restore.
- Added input validation and local-storage size limits for uploaded stickers.
- Existing attendance, course scheduling, and finance records are unchanged.

---

# Trackerist 4.4.1 — Calendar customization popup

- Replaced the always-visible customization panel with one **Customize calendar** button.
- Moved theme, custom colors, sticker upload/library, date sticker and note controls, and live preview into a Bootstrap modal.
- Kept the calendar as the main page content; customization controls no longer push the calendar down.
- Made the modal body scrollable and bounded its height on mobile to prevent a tall settings panel.
- Preserved existing calendar decorations, theme settings, and backup compatibility.

---

# Trackerist 4.4.2 — Calendar modal update fix

- Fixed calendar customization updates triggering a full page render while the modal is open.
- Added an in-place calendar refresh so theme, sticker, and date-decoration changes do not destroy the active Bootstrap modal.
- Preserved the existing calendar and attendance data model.
- Automated test suite: 166 tests passing.

---

# Trackerist 4.5.1 — Schedule Tools Popup

- Removed the standalone **Schedule Planner** and **Scan Schedule** links from the sidebar.
- Kept **Courses & Events** as the single entry point for schedule tools.
- Added one **Scan Schedule** button on Courses & Events that opens a responsive popup.
- Added tabs inside the popup for **Scan Schedule** and **Schedule Planner**.
- Kept the existing schedule scanning, OCR review, duplicate checks, class import, and weekly planner functionality.
- After importing scanned classes, the app returns to Courses & Events instead of navigating to a standalone planner page.
- Updated the offline service-worker cache identifier to refresh the 4.5.1 assets.

---

# Trackerist 4.5.2 — Calendar Stickers & Date Colors

- Restored custom sticker uploads inside the Calendar customization popup.
- Users can assign one uploaded sticker and a custom color to an individual calendar date.
- Date colors and sticker assignments are stored in app settings and included in JSON backup/restore.
- Existing uploaded calendar card background remains supported and independent of light/dark mode.
- Sticker uploads accept PNG, JPG, and WebP up to 150 KB each, with a maximum of 10 stickers and a 900 KB combined stored-data limit.
- Date customization is capped at 366 saved dates during backup normalization.
- Existing courses, attendance records, and schedule data are unchanged.

---

# Trackerist 4.5.3 — Clear Glass Calendar

- Made the calendar card surface transparent when no uploaded card background is selected.
- Updated every date tile to use a glassmorphism treatment with translucent fill, blur, subtle border, and soft shadow.
- Preserved user-selected per-date colors as translucent glass tints instead of opaque blocks.
- Added dark-mode glass styling while retaining each date's selected color.
- Kept uploaded date stickers, calendar card themes, attendance indicators, and backup data compatible.
- Updated Calendar customization wording to describe the glass date tint control.

---

# Trackerist 4.5.4 — Calendar Reliability Fix

## Audit findings fixed
- Reset Card Theme now removes only the uploaded calendar card image/name; date colors and uploaded stickers are preserved.
- Opening Calendar customization preloads the selected date’s saved color and sticker.
- Clearing a date style also resets the controls, preventing a stale color/sticker from being reapplied accidentally.
- Date color picker updates the sample glass tile in the preview; changing the selected date loads that date’s tint into the preview.
- Sticker uploads enforce the same 900 KB combined data limit used by backup normalization, preventing silent sticker loss on backup/restore.
- Save button wording changed to Done because changes are persisted immediately by the app store.

## Verification
- JavaScript syntax checks passed.
- Automated Node test suite: 175 passed, 0 failed.
- Browser/device interaction and live deployment still require manual verification.

---

# Trackerist 4.5.5 — Responsive Mobile Layout

## Changes
- Hardened responsive layout behavior for phone, tablet, narrow-width, and landscape screens.
- Added safe-area-aware spacing for bottom navigation and mobile content.
- Improved sidebar offcanvas sizing and scrolling on smaller viewports.
- Improved modal sizing and internal scrolling on mobile.
- Reduced calendar cell sizing and spacing on narrow phones while preserving the seven-column calendar.
- Added overflow safeguards for cards, forms, media, tables, and long text.
- Preserved the existing desktop layout and mobile bottom navigation.

## Verification
- Responsive stylesheet and viewport configuration checked in source.
- Automated project tests and JavaScript syntax checks run before packaging.
- Real-device/browser visual testing is still required to confirm behavior on the user's target phones.

---

# Trackerist 4.5.6 — Profile, calendar controls, and holiday attendance

- Moved profile details, photo/banner uploads, and dashboard personalization into a dedicated Profile page linked at the top of the sidebar.
- Removed profile and personalization controls from Settings & Backup; kept workspace preferences, backup/restore, and account controls there.
- Removed the dashboard profile banner section. Sidebar profile now shows the user's image, banner, name, and academic details.
- Profile picture and banner previews use centered, contain-style rendering to avoid cropping the uploaded image.
- Added calendar background brightness and blur controls, persisted in settings and backups.
- Added a one-tap Holiday status for class attendance; holiday records remain excluded from attendance rate calculations.
- Kept the text Log out action while removing the non-working sidebar exit icon.

---

# Trackerist 4.5.7 — Schedule sharing

## New
- Added a Share schedule action to Courses & Events.
- Create a shareable URL that opens a schedule preview in another user's Trackerist.
- Download a standalone Trackerist schedule JSON file for messaging apps or offline transfer.
- Optional sharing of venue/room and professor name; both are excluded by default.
- Recipients can review a schedule before importing it.
- Import merges schedule items and skips exact duplicates without replacing existing courses.
- Schedule shares exclude attendance, profile data, account credentials, fines, bills, payments, and other personal workspace data.

## Notes
- Share links contain the schedule data in the URL fragment. No Trackerist server account or cloud storage is used.
- Long schedules may exceed practical URL limits; use the JSON file option in that case.
- Anyone who receives a share link or file can view the included schedule details. Share only with intended recipients.

---

# Trackerist 4.5.8 — Sidebar profile cleanup

- Removed the close/exit X button beside the profile area at the top of the sidebar.
- Mobile sidebar can still be dismissed using the Bootstrap backdrop or Escape key.
- Kept the separate Log out action in the sidebar utility area.

---

# Trackerist 4.5.9

- Calendar background image can be clearer using a new adjustable overlay/wash slider (0–60%).
- Calendar theme upload accepts animated GIF, including mobile file pickers, with the existing 700 KB limit. GIF data is preserved in JSON backups.
- Dashboard widget controls are restored to Settings & Backup and persist immediately.
- Profile picture and banner have horizontal/vertical positioning sliders. The original uploaded media is not rewritten by position adjustments.
- Added normalized settings defaults for image positions and calendar overlay.

---

# Trackerist 4.6.0 — Dashboard Design Refresh

## Dashboard hierarchy
- Replaced the crowded dashboard header and duplicate metric row with a compact greeting, semester selector, and notification shortcut.
- Added one hero summary card with today's next class (when scheduled) and the overall academic attendance ring.
- Added four primary quick actions: Scan Schedule, Log Attendance, Add Task, and Calendar.
- Moved secondary dashboard details into Overview, Schedule, Progress, and Achievements tabs.
- Moved the animated progress sticker and XP summary into the Achievements tab instead of the first dashboard view.

## Visual system
- Applied the 60/30/10 palette: off-white light canvas, charcoal dark canvas, neutral white/dark surfaces, and the configured brand accent.
- Standardized dashboard card radius, spacing, subtle borders, tab styles, and responsive bento-style alignment.
- Added compact single-line empty states for no classes, no pending bills, no records, and no upcoming deadlines.
- Kept dashboard widget visibility settings in Settings & Backup.

## Compatibility
- Existing courses, attendance, semester, finance, productivity, profile, calendar, schedule-sharing, and backup data formats are unchanged.
- Dashboard details remain available in the new tabs; no user records are deleted.

---

# Trackerist 4.7.0 — Summary Dashboard Layout

## Dashboard structure
- Reorganized the dashboard to follow the supplied reference: compact header, three summary pills, and one active content panel at a time.
- Added Semester, To-Do, and Balance summary pills with live values from the user's local Trackerist data.
- Kept the existing semester selector, attendance summaries, today schedule, quick actions, and recent attendance in the Semester panel.
- Added a task checklist panel. Marking a task complete updates the existing task record and productivity totals.
- Added an Outstanding Balance panel that uses the finance engine's actual unpaid balance, including unpaid event fines and remaining bills.
- Preserved the existing mobile floating navigation and its working routes rather than replacing them with mock destinations.

## Compatibility and safety
- No sample attendance, task, semester, or peso amounts are hard-coded into the dashboard.
- Existing data models, backups, calendar customization, schedule sharing, profile media, and attendance rules are unchanged.
- Long dashboard panels remain scrollable; the reference's `overflow:hidden` zero-scroll rule was not applied globally because it could clip real user data on smaller screens.

---

# Trackerist 4.8.0 — Finance Consolidation & Feature Cleanup

## Changes
- Added one Finance Ledger route with All, Bills, Fines, and Paid filters.
- Consolidated finance navigation into one sidebar/mobile destination. Existing `#/bills`, `#/fines`, and `#/payments` links redirect to `#/ledger` for backward compatibility.
- Kept bill, manual fine/waiver, and payment editors and retained delete protections for bills with linked payments.
- Routed the former standalone `#/planner` entry to Courses & Events. The weekly course timetable remains available inside the existing Schedule Tools popup; it is not the same data/workflow as personal tasks and study plans in Productivity, so the underlying planner module was retained.
- Centralized attendance percentage aggregation through `getSemesterAttendance`, with explicit event counting modes so all-course record summaries retain their existing one-record-per-day behavior while semester summaries continue to count four event slots separately.
- Removed the progress sticker from the Home dashboard. Sticker upload, preview, position, and removal remain in Profile.
- Updated the service-worker cache name and added the new ledger module to the offline precache.

## Intentionally not removed
- Summary detail modal and Schedule Tools popup remain because they still expose semester details and the scanner/planner workflow. Removing them without replacing those actions would remove functionality.
- CSS was not mass-trimmed to an arbitrary 15 KB target. The stylesheet contains application-specific layouts and responsive behavior; deleting rules based only on apparent Bootstrap overlap risks regressions. A selector-usage audit and visual regression pass are needed first.
- Legacy migration routines were retained. They are used for importing older Trackerist data and backup formats; removing them requires verified migration-coverage data.
- `bills.js`, `fines.js`, and `payments.js` remain as focused editor modules reused by the unified ledger. The user-facing screens/navigation are consolidated without deleting reusable business workflows.

## Verification
- Automated suite: 205 passed, 0 failed.
- Browser/device interaction and deployed Vercel behavior have not been manually verified in this release.

### Profile layout refinement
- Removed the redundant “My Profile” page heading so the profile banner and larger avatar lead the screen.
- Replaced the four separate shortcut tiles with a single, full-width settings list using simple icon, label, and chevron rows.
