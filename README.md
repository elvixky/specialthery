# Dudu & Bubu – Little Lucky Treasure

This is a tiny, private, single-page surprise site for your girlfriend – with a soft romantic aesthetic, photos from your picnics, interactive memories, music, and a downloadable date coupon.

It’s built as a **static HTML/CSS/JS** page so you can easily host it on Netlify, GitHub Pages, Vercel, or any simple static hosting.

---

## 1. Files overview

- `index.html` – main single-page site with all sections (landing, scratch reveal, gallery + timeline, final message, lightbox).
- `style.css` – soft pastel, mobile-first styling with Playfair Display for headings and Inter for body.
- `script.js` – all interactions: scratch/peel, custom cursor sparkles / tap ripples, gallery + lightbox, timeline, audio controls, confetti, final love message, date coupon PDF, password gate, and setup panel.
- `imges/` – put your 3–4 photos here (picnic & silly couple pics).

You can open `index.html` directly in the browser to preview everything locally.

---

## 2. Adding your real content

You have **two ways** to update names, photos, text, and song:

### Option A – Quick in-page setup panel (no coding)

1. Run the site (open it via `index.html` locally, or via your hosted URL).
2. Add `?setup=1` to the URL, for example:
   - `file:///.../index.html?setup=1`
   - `https://your-secret-netlify-site.netlify.app/?setup=1`
3. A **“Setup for Bubu”** panel appears at the bottom.
4. Fill in:
   - **Your nickname (you)** – e.g. `Bubu`
   - **Her nickname** – e.g. `Dudu`
   - **Love note** – 2–4 short lines (each line separated by a line break).
   - **Song URL** – a direct MP3 link if you have one (works best), or a streaming URL (autoplay is less reliable).
   - **Photo config JSON** – see shape below.
   - **Memory timeline JSON** – see shape below.
   - **Require password** – check if you want a simple front-door password.
   - **Password** – the secret word you’ll share with her.
5. Click **“Preview with this config”**:
   - The page will update immediately using your values (for this session).
   - This does **not** permanently write to your files – it’s just for live preview.
6. Once you’re happy, copy your final values into `script.js` (Option B).

### Option B – Edit the config directly (recommended for final version)

Open `script.js` and edit the `SITE_CONFIG` object near the top:

```js
const SITE_CONFIG = {
  youName: "Bubu",
  herName: "Dudu",
  loveNoteLines: [
    "First line of your love note",
    "Second line...",
    "Third line..."
  ],
  songUrl: "https://example.com/your-song.mp3",
  photos: [
    {
      id: "picnic-1",
      src: "imges/picnic1.jpg",
      srcset: "",
      alt: "Us on a picnic blanket, smiling at each other",
      caption: "Our picnic, Jan 2025"
    },
    // add or tweak up to 3–4 photos
  ],
  memories: [
    {
      date: "Jan 2025",
      text: "The picnic where you stole my fries and my whole heart."
    },
    // add more 1-line memories here
  ],
  requirePassword: false,
  password: "strawberry"
};
```

#### Photo config shape

Each photo entry:

```js
{
  id: "picnic-1",            // any unique id (string)
  src: "imges/picnic1.jpg",  // path inside your project
  srcset: "",                // optional responsive sources; can leave empty
  alt: "Description for screen readers",
  caption: "Caption under the photo"
}
```

Put your actual image files into the `imges` folder, and point `src` to them.

#### Memory timeline shape

Each memory entry:

```js
{
  date: "Jan 2025",
  text: "One-line memory about that day."
}
```

These show up as horizontal swipeable cards under the gallery.

---

## 3. Music details

- **Best-case**: use a direct MP3 link hosted somewhere that allows hotlinking.
  - Example: `songUrl: "https://your-bucket.s3.amazonaws.com/favorite-song.mp3"`
- **Streaming links (YouTube, Spotify, etc.)** will usually not autoplay due to browser restrictions.
  - The button still works, but it may open a new tab or not play directly as audio.
- The audio:
  - Starts playback attempt when she taps **“Start the little surprise”** (if a valid URL is set).
  - Can be controlled via the music button and volume slider in the header.
  - Triggers a higher-intensity confetti burst if playing when the final message appears.

---

## 4. Password & privacy

This is a private, unlisted page, but **not** industrial-grade security.

- In `SITE_CONFIG`:
  - Set `requirePassword: true`.
  - Set `password: "your-secret-word"`.
- She’ll see a small modal asking for the password before entering.
- The page includes:
  - `<meta name="robots" content="noindex, nofollow" />` so search engines should not index it.
  - Copy-link button in the header to quickly share the **secret URL**.

For stronger privacy:

- Host on Netlify or Vercel using a **non-obvious URL slug** (e.g. `dudu-lucky-stars-49f2`).
- Only share the exact link and password with her privately.

---

## 5. Flow & interactions (what she’ll experience)

1. **Landing screen**
   - Heading like “Hey Dudu 💖”, with a slowly floating hero photo.
   - A gentle **“Start the little surprise”** button.
2. **Custom cursor / tap effects**
   - On desktop: soft sparkly trail that follows the cursor.
   - On mobile: soft tap ripple when she touches the screen.
   - There’s a **Sparkles on/off** toggle in the header.
3. **Scratch / peel reveal**
   - Section titled **“First tiny surprise”**.
   - She drags (mouse or finger) over the card to scratch away a pastel layer.
   - Reveals a sweet line plus a key picnic photo.
   - There’s a fallback **“I’m on keyboard — just reveal it”** button for accessibility.
4. **Photo gallery + memory timeline**
   - 3–4 polaroid-style cards in a grid.
   - Clicking/tapping opens a **full-screen lightbox** with captions (e.g. “Our picnic, Jan 2025”).
   - Arrow keys and buttons allow cycling between photos.
   - Beneath that, a **horizontal swipeable timeline** with date + 1-line memory cards.
5. **Final reveal & love note**
   - Button: **“I’m ready for my final surprise”**.
   - Scrolls to a full-screen style section with:
     - A heading like **“To my Dudu, from your Bubu”**.
     - Your 2–4 love note lines, animated in gently (typewriter-style fade up).
     - Confetti burst; extra bursts while music plays.
     - Big CTA: **“Download your date coupon”**.
   - Coupon uses a simple, printable **PDF** generated in the browser via jsPDF.

---

## 6. Date coupon PDF details

When she clicks **“Download your date coupon”**:

- A one-page PDF is generated via `jsPDF` with:
  - Title `A date coupon for [herName]`.
  - Subtitle referencing both your nicknames.
  - A playful description of what the coupon is worth.
  - “Valid forever. Redeemable by original Dudu only.”
- The filename uses both nicknames, e.g. `date-coupon-bubu-dudu.pdf`.

You can tweak the wording in `script.js` inside the `couponButton` click handler if you’d like to customize it further.

---

## 7. Accessibility & keyboard support

- Buttons and cards are focusable and have visible focus outlines.
- Gallery cards can be opened via **Enter / Space**.
- Lightbox:
  - **Esc** closes it.
  - **Left/Right arrows** navigate photos.
- Scratch reveal has a **keyboard-only reveal button**.
- Images include `alt` text and captions.
- There is a basic `noscript` block that shows a static gallery and love note if JavaScript is disabled.

---

## 8. Deploying the site

You can deploy this as a plain static site.

### Option A – Netlify (easy, recommended)

1. Create a free Netlify account.
2. In the Netlify dashboard, click **“Add new site” → “Deploy manually”**.
3. Drag and drop your folder (the one with `index.html`, `style.css`, `script.js`, `imges/`) into the upload area.
4. Netlify will give you a URL like `https://your-site-name.netlify.app/`.
5. (Optional) Go to **Site settings → Change site name** to something cute (but not guessable).

### Option B – GitHub Pages

1. Create a new GitHub repo and push your files.
2. In the repo, go to **Settings → Pages**.
3. Choose **Deploy from branch**, select `main` (or `master`), and root folder.
4. GitHub will give you a URL like `https://username.github.io/repo-name/`.

### Option C – Any static host

Any host that can serve static files (Vercel, S3 + CloudFront, etc.) will work. Just make sure all files, including the `imges` folder, are uploaded with the same relative structure.

---

## 9. Updating later

To change text, photos, or the song:

- **Small quick tweaks** – use the `?setup=1` panel to test, then mirror your changes into `SITE_CONFIG` in `script.js`.
- **Add/replace photos**:
  1. Put the new photo file into the `imges` folder.
  2. Add or update an entry in `SITE_CONFIG.photos`.
- **Change memories** – update `SITE_CONFIG.memories` entries.
- **Change the password** – update `SITE_CONFIG.password` and ensure `requirePassword` is `true`.

---

## 10. Notes & tiny ideas

- You can rephrase the microcopy to sound like the way you two actually talk:
  - Landing subtitle, scratch message, timeline one-liners, final note, coupon text.
- Want extra magic?
  - Swap one of the photos for a **“this or that”** card graphic or a mini **“our first date” quiz** image and phrase.
  - Or add more timeline cards that hint at future plans (trips, concerts, silly goals).

Whatever you change, the structure is there so the experience still feels like a **little secret treasure chest** made just for her. 💛

