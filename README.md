# Kana & Kanji Studio (iPad PWA for Vercel)

An iPad-first Japanese writing & Anki-style spaced repetition app covering **Hiragana**, **Katakana**, and **JLPT N5 Kanji**.

## Features
- **Phase 1 (Test First):** Strict Anki-style daily recall gate (`Again`, `Hard`, `Good`, `Easy`) with hidden trace guide until revealed.
- **Phase 2 (Learn 4/Day):** Configurable daily batch of 4 new characters with Apple Pencil / touch pressure-sensitive drawing canvas.
- **Extras Panel:** Every character displays its **Dakuten (`゛`)**, **Handakuten (`゜`)**, **Small Kana (`ゃ/ゅ/ょ/っ`)**, **Long Vowel rules**, and **Related Words** with native `ja-JP` Web Speech audio.
- **Offline PWA + Persistent Storage:** Automatically saves progress in `localStorage` with 1-click JSON Export/Restore.

## Deploy to Vercel in 60 Seconds
1. Extract this zip folder and push it to a GitHub repository (or run `npx vercel` directly inside the folder).
2. On [vercel.com](https://vercel.com), click **Add New Project**, import your repo, and click **Deploy** (Vite settings are auto-detected).
3. Open your Vercel URL in **Safari on your iPad**, tap **Share → Add to Home Screen** to install it as a standalone full-screen app.
