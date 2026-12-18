# C# Unboxed

**Live app: https://pooja-manvani.github.io/csharp-unboxed/**

**Concepts, opened up.** An interactive, visual way to learn the C# / .NET roadmap: 8 modules, 133 concepts, from data types to OAuth.

Each concept has:
- a plain-language definition, with "Explain more"
- a **picture lesson** (35 concepts) where items animate between boxes, split into parts where a concept breaks down (for example, Collections → List, Dictionary, HashSet, Queue, Stack)
- an animated **flow** diagram synced line by line with the code
- extra real-world code examples (dropdown)
- where you'll use it, in business and in tech development
- deep-dive drawers (ⓘ) on key parts
- optional audio narration (browser text-to-speech)
- numbered learning path (2.1, 2.1.3 …) with progress saved in your browser

## Feedback

This is an early version, built in one go, so feedback is very welcome!

- **On a specific concept:** open it in the app and click **Suggest a fix**. The form opens with the concept already filled in.
- **Bugs or ideas:** [open an issue](https://github.com/Pooja-Manvani/csharp-unboxed/issues/new/choose) and pick a form.

You'll need a free GitHub account to submit.

## Run it

It is a static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

**Quickest:** double-click `index.html`.

**Recommended:** serve the folder locally, then open http://localhost:8080. Use any one of these:

```bash
python -m http.server 8080
npx serve .
dotnet tool install --global dotnet-serve && dotnet serve -p 8080
```

You need internet only for the fonts. Narration works best in Chrome or Edge. The original first version is in `v1/index.html`.

## Project structure

| File | What it holds |
|------|---------------|
| `index.html` | App shell, styles, player, scene engine, narration |
| `data.js` | Modules, sections, concepts, flow steps and main code |
| `defs.js` | Plain-language definitions |
| `extras1.js` | Extra examples, usage and deep dives (C# basics, Advanced C#) |
| `extras2.js` | Extra examples, usage and deep dives (OOP to Identity) |
| `scenes.js` | Picture lessons (boxes, parts and steps) |

### Adding a concept
Add an item to a group in `data.js`:

```js
{t:'Title', d:'Short description',
 f:'Node~what happens~codeLine|Node 2~...~2',   // flow nodes
 c:`code here`}
```

Then add, keyed by the same title: a definition in `defs.js`, examples in `extras*.js`, and optionally a picture lesson in `scenes.js`.

## Deploy free with GitHub Pages
1. Push this folder to a repository named `csharp-unboxed`.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
4. After a minute or two the app is live at `https://<your-username>.github.io/csharp-unboxed/`.
