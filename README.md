# Muruganey Thunai website

A static website: a closed book that opens to a random saying (372 sayings in Tamil and English), with an optional devotee sign-up that writes to a Google Sheet.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page and its styling |
| `app.js` | Book behaviour, saying of the day, sign-up form. The Sheet URL goes at the top of this file |
| `sayings.js` | All the sayings. Each line is `["Tamil", "English"],` |
| `google-sheet-script.gs` | Runs inside Google and adds each sign-up to your Sheet |

## 1. Connect the Google Sheet (5 minutes)

1. Create a new Google Sheet. Name it anything, for example "Murugan devotees".
2. In the Sheet, choose **Extensions > Apps Script**.
3. Delete the sample code, paste in everything from `google-sheet-script.gs`, and save.
4. Choose **Deploy > New deployment**. Click the gear and pick **Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and approve the permissions.
6. Copy the **Web app URL**. Open it in a browser once. You should see "Muruganey Thunai sign-up endpoint is running."
7. Open `app.js` and paste the URL between the quotes in `var SHEET_ENDPOINT = "";`.

The first sign-up creates a tab called **Visitors** with these columns: Received at, Name, Phone, Town or city, Consent, Browser language.

If you change the script later, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.

## 2. Put the site online

Upload the whole folder to any static host. Free options: Netlify (drag the folder onto app.netlify.com/drop), GitHub Pages, Cloudflare Pages. Then point your own domain at it if you have one.

## 3. Test

Open the live site, tap the book, fill the form with a test name and number, and check that a row appears in the Sheet within a few seconds. The form asks once per browser. To see it again, open the site in a private window.

## Editing

- **Sayings:** edit `sayings.js`. Keep the `["Tamil", "English"],` shape. Each visit shows the sayings in a fresh random order, and every saying appears once before any repeats.
- **Consent wording and the fields collected:** `index.html` (the form) and `google-sheet-script.gs`.

## Notes on visitor details

- The form only sends details when the visitor ticks the consent box. Skipping still opens the book.
- Phone numbers are personal data. Keep the Sheet private, share it only with people who need it, and add a short privacy line to the site saying what you do with the numbers. If you plan to send WhatsApp messages in bulk, check WhatsApp's rules for business messaging first.
- The sayings are original wording written for this site. They are not quotations from any printed book. Replace them with your book's own text if that is what devotees should read.
# ommuruga
# ommuruga
