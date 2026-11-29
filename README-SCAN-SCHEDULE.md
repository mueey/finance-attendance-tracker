# Trackerist 3.3 — Scan Schedule (camera/photo import)

## What is new

Choose **Schedule Planner → Scan Schedule** or **Courses & Events → Scan Schedule**. Take a picture with your camera or upload an image (up to 8 MB). When supported, Trackerist extracts schedule text and proposes academic classes. You must **review and correct** the course name/code, weekdays, start and end time, room number, professor name, and first/last semester dates before import. You can also paste copied timetable text or add rows manually. Check the courses to import and click **Add selected classes to calendar**. Classes appear automatically every selected weekday between the start and end dates. Existing attendance and fines are not touched. Academic classes have no automatic fine rate.

A recognized example line is:

```
CS 105 | Web Development | Mon/Wed/Fri | 8:00 AM - 9:30 AM | Room B-204 | Prof. Santos | 2026-11-09 - 2027-03-31
```

Multiple lines are supported, as are simple pipe- or tab-delimited tables with a column header (`Course Code | Subject | Days | Time | Room | Instructor | Start | End`). Formats depend on the school. Tesseract and experimental browser OCR can misread multi-column grids. The app will *not* invent unrecognized dates and will require both a start and an end date. Choose an existing semester from the Review screen to fill missing dates, or enter the dates manually. Dates use YYYY-MM-DD in the editor, or MM/DD/YYYY in image text (U.S. month/day style). For ambiguous dates, type the correct date manually.

## IMPORTANT: OCR support and hosting limitations

**On GitHub Pages/mobile:** The photo/camera upload interface works on a compatible browser. Automatic OCR is attempted only if the browser exposes the experimental `TextDetector` API. This is NOT generally available across Android/iOS browsers. On unsupported browsers the user can copy text from the image with the phone's Gallery/Photos/Google Lens *outside the app*, paste it into the textbox, and import after review. No text-recognition cloud API or Tesseract.js WASM assets are bundled with the GitHub Pages version. **Do not advertise guaranteed fully automatic image reading on every phone or on GitHub Pages.** The text parser and calendar import do work offline after PWA install.

**On a computer with local Tesseract:** A reliable fully offline OCR path is supplied as an optional helper. This is *separate* from ordinary GitHub Pages hosting. Install [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) on the computer and make sure `tesseract --version` works in the terminal (English language data needed). Run:

```
python run-ocr-server.py
```

Then open `http://127.0.0.1:8000`. Select a schedule image. The app processes it via the same-origin local endpoint `/api/ocr` using Tesseract, extracts text, and opens the Review step. The helper binds only to loopback (127.0.0.1); it is **not exposed to a phone on a different device** or to the internet. Photos are placed in a temporary file and deleted after recognition. This local Python helper must run with the computer on; it is not installed by the GitHub Pages deployment.

**Privacy:** The browser image preview and temporary OCR helper do not store scanned photos in the app's records and do not send them to external OCR services. The confirmed course details are stored locally and included in JSON backups. Read `privacy.html` for more details. External photo/gallery apps you use for copying text have their own handling.

## Update from 3.2

1. In Settings, download a JSON backup. Do not erase the site's storage.
2. Upload the **contents** of the `trackerist-2` directory to the GitHub Pages repo root. Include `js/features/schedule-scan.js`, `js/core/schedule-import.js`, `js/core/schedule-ocr.js`, modified `js/app.js`, updated `sw.js`, `css/app.css`, `privacy.html`, etc.
3. Commit changes. Refresh online to activate `trackerist-v3.3.0` service worker cache.
4. Sign in; visit **Schedule Planner → Scan Schedule**, test photo upload and the manual paste path. Confirm classes are visible in Calendar for their meeting days. Run `npm test` locally (no third-party Node dependencies required).
5. If you want local OCR on your computer, install Tesseract and run `python run-ocr-server.py`. GitHub Pages does not run Python code.

Keep using the regular local account. This update does not change the stored attendance, fines, bills, or payments schema. Imported schedules are ordinary class records and remain fully editable.
