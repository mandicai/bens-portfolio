# How to update the website

You don't need to know how to code. Most updates are typing into one file or uploading a picture.

**Live site:** https://mandicai.github.io/bens-portfolio/
**Files:** https://github.com/mandicai/bens-portfolio

**On this page**

- [Before you start](#before-you-start)
- [Part 1: Change the words](#part-1-change-the-words)
- [Part 2: Add a new piece of work](#part-2-add-a-new-piece-of-work)
- [Part 3: Add a fish](#part-3-add-a-fish)
- [If something goes wrong](#if-something-goes-wrong)
- [Optional: preview changes on your own computer](#optional-preview-changes-on-your-own-computer)

---

## Before you start

You need a free [GitHub](https://github.com) account, and Mandi needs to give it access (on GitHub: **Settings → Collaborators → Add people**). Accept the invitation in your email.

These are the only places you'll need:

| Where | What it's for |
|---|---|
| `content.yaml` | All the words on the site |
| `public/materials/` | Pictures and videos of the work |
| `public/fish/` | Fish pictures and animations |
| `src/main.ts` | The list of work: which picture goes with which piece, and in what order |
| `src/tank/fish-types.ts` | The list of fish |

### How to edit a file

1. Open the [project on GitHub](https://github.com/mandicai/bens-portfolio) and click the file.
2. Click the **pencil** (top right of the file).
3. Make your change. `Cmd+F` (Mac) or `Ctrl+F` (Windows) finds words in the file.
4. Click **Commit changes…**, write a few words about what you did, and click **Commit changes** again. "Commit" just means "save".

**Saving publishes your change to the real website**, usually within a few minutes. Refresh the site with `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows) to see it.

### How to upload a file

1. On GitHub, click into the folder it belongs in, such as `public`, then `materials`.
2. Click **Add file → Upload files** and drag your file in.
3. Click **Commit changes**.

Files must be under 25 MB to upload this way.

**Naming files:** use lowercase letters, numbers and dashes, with no spaces: `night-walk.jpg`, not `Night Walk FINAL.JPG`. Capital letters matter, so `Fish.png` and `fish.png` are different files.

---

## Part 1: Change the words

Open `content.yaml` and find the words you want to change. Three rules cover almost everything:

**1. Only change what's to the right of the colon.**

```yaml
  title: Apple Box
```

Here you can change `Apple Box`, but leave `title:` alone.

**2. Keep the spaces at the start of each line.** They tell the site what belongs to what. Use the space bar, not Tab.

**3. If a one-line piece of text has a colon or a `#` in it, put double quotes around it.**

```yaml
  title: "Bloom: A Brand Treatment"
```

### Longer text

A `|` means the text continues on the lines below. Indent every line by the same amount, and leave a blank line between paragraphs:

```yaml
    description: |
      This is the first paragraph.

      This is the second paragraph.
```

### Good to know

- Anything left blank after the colon doesn't show on the site.
- `Description here.`, `Details here.` and `Tools used to make this here.` are placeholders. Visitors don't see them until you replace them.
- Lines starting with `#` are notes to you. Visitors never see them.
- The `year` is saved for each piece but isn't shown on the site at the moment.

### Add a piece of writing

Find `writings:` near the bottom of `content.yaml`. Copy this, paste it on the line right below `writings:`, and change the words:

<!-- example: writing -->
```yaml
  - id: my-new-story
    title: My New Story
    type: essay
    year: 2026
    excerpt: |
      One or two sentences that show in the list.
    text: |
      The first paragraph.

      ### A heading

      The next paragraph.
```

- `id` is a nickname visitors don't see. Each piece needs a different one.
- `type` must be `script`, `treatment`, `storyboard` or `essay`.
- In a `script`, start a paragraph with `SCENE:`, `CHARACTER:`, `DIALOGUE:` or `ACTION:` to give it screenplay styling.

---

## Part 2: Add a new piece of work

There are three steps: upload it, describe it, and add it to the list. The **nickname** (here, `night-walk`) connects them, so it must be spelled the same way each time.

### Step 1: Upload the picture or video

Upload it to `public/materials/`.

- **Pictures:** `.jpg`, `.png` or `.gif`. iPhone `.heic` photos won't work, so export them as `.jpg` first.
- **Videos:** `.mp4` or `.mov`, exported as **H.264**. ProRes files won't play in most browsers.

If the video is already on YouTube, Vimeo or Instagram, skip this step and use its link in Step 2.

### Step 2: Describe it

In `content.yaml`, find `projects:`. Paste this on the line right below it and change the words:

<!-- example: project text -->
```yaml
  night-walk:
    title: Night Walk
    year: 2026
    description: A short sentence about it.
    detail: |
      More about it, shown on the piece's own page.
    tools: Procreate, After Effects

```

You can add either of these lines under `year:`, lined up with it:

- `latest: true` shows the piece under the **Latest** filter. To stop featuring an older piece, delete that line from it.
- `video_link: https://...` plays a YouTube, Vimeo or Instagram video on the page.

### Step 3: Add it to the list

In `src/main.ts`, find `const projectMedia`. Paste this on the line right below it:

<!-- example: project media -->
```ts
  {
    id: 'night-walk',
    category: 'illustration',
    img: `${base}materials/night-walk.jpg`,
    gradient: 'linear-gradient(145deg, #c8d0e8 0%, #6070b0 100%)',
    size: 'half',
  },
```

- `id` is the nickname from Step 2.
- `category` is `animation` or `illustration`. (`motion` exists too, but its filter button is hidden for now.)
- **For a video file,** change `img:` to `video:` and use the video's filename.
- **For a `video_link` with no file,** delete the whole `img:` line.
- Leave `gradient` and `size` as they are. The gradient is the color that shows if there's no picture.

Copy the punctuation exactly, including the slanted `` ` `` marks and the comma at the end.

### Other changes

- **Reorder work:** in `src/main.ts`, move a whole block, from its `{` to its `},`.
- **Hide a piece:** in `content.yaml`, delete its block. It disappears from the site.
- **Swap a picture:** upload the new one with a **new filename**, then change the filename in `src/main.ts`. If you reuse the old name, the site keeps showing the old picture.

### Keeping the site fast

New work appears at its full size, which can load slowly. After adding some, ask Mandi to run `npm run optimize`, which makes smaller copies for the web. You can also [do it yourself](#make-new-pictures-load-faster).

---

## Part 3: Add a fish

A fish can be a **still picture** that glides around, or an **animation** with a moving tail and fins. The site handles the swimming, turning and bobbing for both.

### Drawing your fish

- **Face it to the right.** The site flips it when it swims left. Reference `testfish.png` to see how it should look.
- **Use a transparent background**, saved as a PNG.
- **Crop close to the fish.** Empty space counts toward its size, so a fish on a big canvas comes out tiny.
- **Keep it small.** About 200 to 300 pixels wide is plenty.

### Option A: A still fish

1. Upload the picture to `public/fish/sprites/`, for example `my-fish.png`.
2. In `src/tank/fish-types.ts`, find `export const FISH_TYPES`. Paste this on the line right below it:

<!-- example: still fish -->
```ts
  {
    id: 'my-fish',
    name: 'My Fish',
    count: 2,
    minSize: 22,
    maxSize: 32,
    minSpeed: 38,
    maxSpeed: 60,
    sprite: `${import.meta.env.BASE_URL}fish/sprites/my-fish.png`,
  },
```

3. Save, wait a few minutes, and visit the Fishtank page.

### Option B: An animated fish

An animated fish needs a **sprite sheet**: one picture containing every frame, plus a small `.json` file that says where each frame is.

**1. Export your frames.** Make a short loop where the last frame leads back into the first. About 8 to 12 frames is enough. Reference `testfish.png` to see how it should look. Export them as separate PNGs with transparent backgrounds, all the same size, named after the fish, and numbered with zeros in front so they stay in order:

```
wiggles_00.png
wiggles_01.png
wiggles_02.png
```

In After Effects, use the Render Queue with **PNG Sequence** as the format and **RGB + Alpha** as the channels.

**2. Combine them into a sprite sheet.** Use [TexturePacker](https://www.codeandweb.com/texturepacker) or the free [Free Texture Packer](https://free-tex-packer.com):

- Drag in all your frames.
- Choose **PixiJS** as the format. If it isn't listed, choose **JSON (Hash)**.
- Turn **rotation** off.
- Name the sheet after your fish, such as `wiggles`, and export it.

You should get two files, `wiggles.png` and `wiggles.json`. Don't rename them afterward, because the `.json` refers to the `.png` by name.

**3. Upload both files into their own folder.** On your computer, put them in a folder called `wiggles`. On GitHub, open `public/fish/`, click **Add file → Upload files**, and drag in the whole folder.

**4. Add it to the list.** In `src/tank/fish-types.ts`, find `export const FISH_TYPES`. Paste this on the line right below it:

<!-- example: animated fish -->
```ts
  {
    id: 'wiggles',
    name: 'Wiggles',
    count: 2,
    minSize: 28,
    maxSize: 40,
    minSpeed: 48,
    maxSpeed: 75,
    animationSpeed: 0.2,
    spritesheet: `${import.meta.env.BASE_URL}fish/wiggles/wiggles.json`,
  },
```

### Adjusting a fish

| Setting | What it does |
|---|---|
| `count` | How many of this fish are in the tank |
| `minSize`, `maxSize` | How big it is. Each fish gets a random size in this range, and its width on screen is about double the number |
| `minSpeed`, `maxSpeed` | How fast it swims. 30 is slow, 90 is quick |
| `animationSpeed` | How fast the frames play. `0.2` is about 12 frames per second, `0.4` is about 24 |

**To remove a fish,** delete its whole block, from its `{` to its `},`. To hide it for now, set `count: 0`.

---

## If something goes wrong

**You can't permanently break the site.** If a typo makes a file unreadable, the change isn't published and the old version stays up. Smaller mistakes, like a wrong filename, do get published, but every earlier version is saved, so you can always go back.

**My change isn't showing up.** Open the [Actions page](https://github.com/mandicai/bens-portfolio/actions) and look at the top row:

- **Yellow dot:** still publishing. Give it a few minutes.
- **Green check:** it's published. Refresh the site with `Cmd+Shift+R` or `Ctrl+Shift+R`.
- **Red X:** there's a typo. Click the row, then **build**, and look for the red text. It usually names the file and line number.

**Common typos**

| Problem | Likely cause |
|---|---|
| Red X after editing `content.yaml` | A colon in text without quotes, or uneven spaces at the start of a line |
| Red X after editing `src/main.ts` or `fish-types.ts` | A missing comma, quote mark or `}` |
| New work doesn't appear | The nickname isn't the same in `content.yaml` and `src/main.ts` |
| Picture is broken | The filename doesn't match exactly, including capital letters and `.jpg` or `.png` |
| A new fish doesn't appear | Its filename doesn't match exactly, or the `.png` for an animated fish is missing or was renamed. The other fish aren't affected |
| Fish is tiny | Too much empty space around the drawing. Crop closer, or raise `minSize` and `maxSize` |
| Fish swims backwards | The drawing faces left. Flip it to face right |

**To undo a change:** open the file on GitHub, click **History**, and click the version from before your change. Copy the old text, paste it back into the current file, and save.

---

## Optional: preview changes on your own computer

Editing on GitHub publishes straight away. If you'd rather see changes privately first, set this up once.

### Set up (once)

1. Install [Node.js](https://nodejs.org) (the version marked **LTS**), [GitHub Desktop](https://desktop.github.com) and [VS Code](https://code.visualstudio.com), a free text editor.
2. In GitHub Desktop, sign in, choose **File → Clone Repository**, and pick `bens-portfolio`. This copies the project to your computer.
3. Choose **Repository → Open in Terminal** (on Windows, **Open in Command Prompt**). A window opens where you type commands.
4. Type this, press Enter, and wait for it to finish:

   ```
   npm install
   ```

### Each time

1. In GitHub Desktop, click **Fetch origin**, then **Pull origin** if it appears. This gets the latest version.
2. Choose **Repository → Open in Terminal**, type this, and press Enter:

   ```
   npm run dev
   ```

3. Open the address it shows, usually http://localhost:5173, in your browser. Only you can see this version.
4. In GitHub Desktop, choose **Repository → Open in Visual Studio Code** and edit the files. The browser updates when you save.
5. To stop the preview, click the terminal window and press `Ctrl+C`.
6. When you're happy with it, go to GitHub Desktop, type a short summary, click **Commit to main**, then **Push origin**. That publishes it.

### Make new pictures load faster

On a Mac, install [Homebrew](https://brew.sh), then type this once:

```
brew install webp ffmpeg
```

After adding or replacing pictures or videos, type this, then commit and push as in step 6:

```
npm run optimize
```
