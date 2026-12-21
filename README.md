# VettedTrain

The VettedTrain website (vettedtrain.com): a client home page with the "Get matched" form, and a coach page with the "Apply to join" form. Both forms save to a Google Sheet, and each sign-up emails team@vettedtrain.com.

| Page | File |
| --- | --- |
| Client home page and "Get matched" form (`/`) | `index.html` |
| Coach page and "Apply to join" form (`/coaches`, linked only from the footer) | `coaches/index.html` |
| Terms of Use (`/terms`) and Privacy Policy (`/privacy`), linked from every footer | `terms/index.html`, `privacy/index.html` |
| Booking page: client waiver, then Stripe payment (`/book`, sent to clients by text, not linked from the site) | `book/index.html`, `assets/book.js` |
| Coach agreement, signed online by approved coaches (`/coaches/agreement`, sent by text, not linked from the site) | `coaches/agreement/index.html` |
| Old links `/request.html` and `/apply.html` | redirect to the pages above |
| Settings (form link, contact email, Instagram link) | `_data/settings.yml` (built into `assets/config.js`) |
| Prices and Stripe links on `/book` | `_data/prices.yml` (built into `assets/config.js`) |
| "Meet the coaches" cards (turn on with **Show "Meet the coaches"** in Settings) | `_data/coaches.yml`, photos in `assets/coaches/` |
| Editor setup for Pages CMS | `.pages.yml` |
| Form sending, shared by both pages | `assets/signup-form.js` |
| Google Sheet connector and alert emails | `apps-script/Code.gs` |

No client or coach data is stored in this repo. Sign-ups go to the **Vetted Sign-ups** Google Sheet: coach applications on the *Applications* tab, client requests on the *Client Requests* tab. The script writes each answer under the column with the matching header and adds any missing header to row 1, so changing the forms doesn't shift columns.

**Wording rules for the site:** VettedTrain is a referral agency and coaches are independent. Never say "hire", "employ", "our staff" or "work for us"; say "join" or "apply" and "coaches on VettedTrain". Coaches set their own rates, hours and clients. No coach rates or fees on the client page. No made-up testimonials, review counts or client numbers.

## Edit the site yourself (no code)
Go to **app.pagescms.org**, sign in with GitHub, and open **johnfernando823/vetted** (branch `main`). You'll see:

- **Coaches**: add, remove or reorder coach cards, and upload their photos.
- **Prices**: the payment buttons on `/book` (title, price shown, Stripe link, texting code).
- **Settings**: contact email, Instagram link, form connection.

Click **Save**. The live site updates in about a minute. Every save is kept in GitHub's history, so any change can be undone.

## Setup

### 1. Put the site online (GitHub Pages)
Repo **Settings → Pages → Build and deployment**: Source "Deploy from a branch", branch `main`, folder `/ (root)`. Save. The site is served at **https://vettedtrain.com** (set by the `CNAME` file).

DNS at the domain registrar:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | johnfernando823.github.io |

Once DNS has spread, tick **Enforce HTTPS** on the Pages settings page.

### 2. Connect the application form to Google Sheets
1. Open the **Vetted Sign-ups** sheet in Google Drive.
2. **Extensions → Apps Script.** Delete the sample code, paste in everything from `apps-script/Code.gs`, and click **Save**.
3. **Deploy → New deployment.** Click the gear and choose **Web app**. Set *Execute as* to **Me** and *Who has access* to **Anyone**. Click **Deploy** and approve the permissions. Google warns that the app isn't verified: click **Advanced → Go to project**. It's your own script.
4. Copy the **Web app URL** (ends in `/exec`).
5. Paste it into **Settings → Form connection** at app.pagescms.org (or `formEndpoint` in `_data/settings.yml`).

Each application becomes a row with status **New**, plus empty columns you fill in as you vet the coach: intro call, background check, certs, insurance, trial session.

If you change `Code.gs` later, go to **Deploy → Manage deployments → Edit → New version** so the live form uses the new code.


### 3. Turn on alerts and coach matching
After pasting a new version of `Code.gs`: **Save**, then **Deploy → Manage deployments → pencil (Edit) → Version: New version → Deploy**. The web app URL stays the same.

Then reload the Google Sheet. A **Vetted** menu appears at the top:

- **Set up sheet**: run once. Adds status dropdowns, a **Coach Roster** tab (every coach whose Status is *Approved*), and a coach picker in *Matched coach*.
- **Suggest coaches for selected client**: click a client's row on *Client Requests*, then run it. Approved coaches are ranked by coach preference, where they train, distance from the client's zip, shared times, what they coach, and client level. **Assign** fills in *Matched coach* and sets Status to *Matched*.
- **Send a test alert email**: checks that alerts reach you.

Every new client request or coach application emails the sheet's owner. To email someone else too, set `ALERT_EMAILS` at the top of `Code.gs`.


### 4. Take bookings: waiver and payment (`/book`)
When a client is ready to book, text them their link, e.g. **vettedtrain.com/book/?pay=single-135**. They sign the waiver, which saves to the **Waivers** tab, emails them a copy, emails you an alert, and fills in *Waiver signed* on their *Client Requests* row. Then they see payment buttons.

**Pricing:** coaches choose their rate and keep 100% of it. Clients pay the rate plus a flat $15 booking fee per session. For packages of 4 or more sessions, paid upfront, the fee drops to $10 per session.

| Coach rate | Single session | 4-session pack | VettedTrain keeps, single (after Stripe's ~3%) | VettedTrain keeps, per pack session |
| --- | --- | --- | --- | --- |
| $100 | $115 | $440 | ~$11 | ~$7 |
| $110 | $125 | $480 | ~$11 | ~$6 |
| $120 | $135 | $520 | ~$11 | ~$6 |
| $130 | $145 | $560 | ~$10 | ~$6 |
| $135 | $150 | $580 | ~$10 | ~$6 |
| $140 | $155 | $600 | ~$10 | ~$6 |

**Turn on payments (once):**
1. Create a free account at stripe.com and connect your bank account.
2. **Stripe Dashboard → Payment Links → New**: a single-session link and a 4-pack link for each coach rate, priced from the table above. Give each link two line items: the coach's rate and the booking fee. Under *After payment*, you can set the confirmation page to `https://vettedtrain.com/`.
3. Paste each link into **Prices** at app.pagescms.org (or `_data/prices.yml`), and set the price to match. Options with an empty `url` are hidden; with none set, clients see "We'll text you a payment link."

**Send one option:** add `?pay=` and the option's key, e.g. `vettedtrain.com/book/?pay=pack4-135`. Always include it: without `?pay=`, clients see "We'll text you a payment link" instead of a button.
**Returning clients** can tap "Already signed before? Skip to payment."

**After changing `Code.gs`** (this update adds the Waivers tab): paste it into Apps Script, Save, then **Deploy → Manage deployments → Edit → New version → Deploy**.

Each week: check Stripe for payments, then pay coaches their rate by bank transfer.

### 5. Add a new coach
1. They apply at **vettedtrain.com/coaches/** (a row appears on *Applications*, status **New**).
2. Intro call, then a trial session and a background check (VettedTrain pays). Certifications are optional for combat coaches. They can start once the check clears and they've signed; CPR/First Aid and their own liability insurance are due within 30 days of their first session. Until insurance is in, give them only lower-risk sessions (strength, pads, no sparring). Tick each column as you go.
3. Text them **vettedtrain.com/coaches/agreement/**. Signing saves to the **Coach Agreements** tab, emails them a copy, and marks *Agreement signed* on their Applications row.
4. Get a W-9 (irs.gov/forms-pubs/about-form-w-9) and a square photo. Set their Status to **Approved**.
5. Add them under **Coaches** at app.pagescms.org (with their photo), and their payment links under **Prices**.
