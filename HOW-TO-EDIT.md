# How to edit this website

This is a plain-English guide to keeping your site up to date. You don't need to install anything: everything below happens on github.com in your browser.

---

## 1. How GitHub Pages works (the 30-second version)

- Your website is just the files in your repository **`hannahkingham/hannahkingham.github.io`**.
- Every time you save ("commit") a change to those files, GitHub rebuilds the site automatically.
- After **about 1–2 minutes**, the change appears at **https://hannahkingham.github.io/**.
- If you don't see it, do a hard refresh (**Ctrl + Shift + R** on Windows, **Cmd + Shift + R** on Mac). Browsers like to show you an old copy.

You can't break anything permanently. GitHub keeps every old version, so any mistake can be undone (see section 7).

---

## 2. Which file is which

| File | What it is |
|---|---|
| `index.html` | **Home** page: about you + timeline. Must keep this exact name. |
| `research.html` | **Research** page: interests, projects, publications |
| `cv.html` | **CV** page: shows `assets/cv/cv.pdf` |
| `cabinet.html` | **Cabinet of Curiosities** |
| `css/style.css` | All the colours, fonts and layout, shared by every page |
| `js/main.js` | Makes the cabinet pop-ups and filters work (no need to edit) |
| `assets/images/` | Put your photos here |
| `assets/cv/` | Put your CV here, named `cv.pdf` |

---

## 3. Editing text

1. On github.com, open your repository and click the file (e.g. `index.html`).
2. Click the **pencil icon ✏️** (top right of the file) to edit.
3. Find the highlighted placeholders. They look like this:
   `<span class="todo">[Insert ... here]</span>`
   Replace the **whole thing**, including the `<span class="todo">` and `</span>`, with your text.
   (While a placeholder is still there, it shows on the website with an orange highlight, so you can spot what's left to do.)
4. Click **Commit changes…** (green button) → **Commit changes**.
5. Wait a minute, then refresh your site.

**Golden rules when editing HTML:**
- Things in `< >` are "tags". Most come in pairs: `<p>` opens a paragraph and `</p>` closes it. Only change the text *between* tags.
- Lines starting with `<!--` and ending with `-->` are **comments**: notes to you that don't appear on the website.
- To add another paragraph, timeline entry, project or cabinet item, **copy a whole existing block and paste it** below, then change the words. Each block is marked with comments showing where it starts and ends.
- Some characters need special codes in HTML: write `&amp;` for **&**. Quotes, apostrophes and accented letters are fine as they are.

---

## 4. Uploading files (photos, your CV)

1. In your repository, click into the folder you want (e.g. `assets` → `images`).
2. Click **Add file → Upload files**, drag your file in, then **Commit changes**.

**Tips:**
- Use simple filenames: lowercase, no spaces (`ben-nevis.jpg`, not `IMG 4021 FINAL.JPG`). Filenames are **case-sensitive**: `Photo.jpg` and `photo.jpg` are different files.
- Shrink big photos first. Phone photos are often 5–10 MB, which makes the site slow. Around 2000 px wide and under 500 KB is plenty. Free tools: squoosh.app or tinypng.com.

### The banner photo
Upload a landscape mountain photo to `assets/images/` named **`banner.jpg`**. It will appear behind the tabs on every page automatically. To use a different filename, or to move the photo up and down, see section 3 of `css/style.css`.

### Your CV
Upload your PDF to `assets/cv/` named **`cv.pdf`**. To update it later, upload a new file with the same name.

### A photo of you (home page)
Upload it to `assets/images/` (e.g. `me.jpg`), then follow the 3 steps in the comment in `index.html`, just above "Insert a photo of yourself here".

---

## 5. Adding to the Cabinet of Curiosities

Open `cabinet.html`. Every item has:
- a **type** (`data-type="quote"`, `"photo"` or `"found"`), used by the filter buttons
- an **index** you write yourself: `Q·001` for quotes, `P·001` for photos, `F·001` for found things
- a **front** (what shows on the card) and **details** (what shows in the pop-up when clicked)

To add one, copy an example block (from `<article class="item"` to its `</article>`), paste it inside the cabinet, and change the text.

**Want a new category** (e.g. books)? Use a new type like `data-type="book"` on the item, and add a matching filter button near the top of the page:
`<button class="button" data-filter="book">Books</button>`

---

## 6. Changing colours or fonts

Open `css/style.css`. Section 1 at the top has all the colours with notes on what each one is for. Change a hex code (like `#b8693e`) and the whole site updates.

---

## 7. Undoing a mistake

- **Before you commit:** just click **Cancel changes**.
- **After you commit:** open the file, click **History** (top right), find the last version that was fine, open it, copy its contents, and paste them back in through the pencil editor. Or just ask me, and send me the file.

---

## 8. Asking Claude for help

The easiest way: tell me what you'd like changed and either paste the file's contents or attach the file. I'll send back the updated file, and you paste it in with the pencil editor (select all → paste → commit).
