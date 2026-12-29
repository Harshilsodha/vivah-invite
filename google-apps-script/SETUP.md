# Google Sheet + Apps Script Setup (5 Minutes, Free)

This connects your wedding RSVP form and moderated **Blessings Wall** to a private Google Sheet that only the family owns.

## Step 1: Create the Google Sheet
1. Go to [Google Sheets](https://sheets.new) and create a new spreadsheet (e.g. `Aarav-Ananya-RSVP`).
2. Click **Extensions → Apps Script**.
3. Delete any default code inside `Code.gs` and paste the entire contents of [`Code.gs`](./Code.gs).
4. Press **Save** (`Ctrl+S` / `Cmd+S`).

## Step 2: Initialize the Tabs
1. In the toolbar dropdown next to **Run**, select **`setupSheets`**.
2. Click **Run** and grant permission when Google asks.
3. Return to your spreadsheet — you'll see two tabs created automatically:
   - **`RSVP`**: All replies. A second submission from the same mobile number **updates the existing row** instead of creating a duplicate.
   - **`Summary`**: Live counts for the family and caterer (**total guests**, **headcount per function**, and **Veg / Jain / Other** totals).

## Step 3: Deploy as Web App
1. In Apps Script, click **Deploy → New deployment**.
2. Choose type: **Web app**.
3. **Execute as:** `Me`
4. **Who has access:** `Anyone` *(required so guests can submit RSVP & read approved blessings)*.
5. Click **Deploy** and copy the Web App URL (ends in `/exec`).

## Step 4: Connect to `wedding.ts`
Paste that URL into `src/config/wedding.ts`:

```ts
links: {
  appsScriptUrl: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',
  ...
}
```

## How to Approve Blessings
1. Open the **`RSVP`** tab.
2. Find the row with a guest's message in column **J (`Message`)**.
3. Change column **K (`BlessingStatus`)** from `pending` to **`approved`**.
4. It immediately appears on the public Blessings Wall — **only their name and message are ever returned**, never their phone number or guest count!
