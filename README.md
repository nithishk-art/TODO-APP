# Todo App

A small browser-based Todo app styled with Bootstrap.

## Overview
- Simple todo list that lets you add, edit, mark done, and delete tasks.
- Uses Bootstrap (via CDN) for styling. No build step required.

## Files
- `index.html` — main HTML file (includes Bootstrap CDN).
- `index.js` — app logic: add/edit/done/delete tasks.
- `style.css` — minimal custom styles.

## Quick start

Open the app in your browser (simplest):

1. Double-click `index.html` or drag it into your browser.

If your browser restricts local file scripts, serve a simple static server:

With Python 3:
```bash
python3 -m http.server 8000

# then open http://localhost:8000
```

With Node (http-server):
```bash
npx http-server -p 8000

# then open http://localhost:8000
```

## What to look for
- The Add button and task action buttons use Bootstrap `btn` classes.
- Enter a task and click **Add** to append it to the list.
- Use the ✔, ✏️, and ❌ buttons to mark done, edit, or delete.

## Development notes
- To use Bootstrap as a local dependency (optional):

1. Create a `package.json` if you don't have one:
```bash
npm init -y
```

2. Install Bootstrap:
```bash
npm install bootstrap
```

3. Update `index.html` to reference the local CSS/JS from `node_modules` or use a build tool.

## Next suggestions (optional)
- Add Enter-key support to submit tasks.
- Persist tasks to `localStorage` so they survive reloads.
- Add accessibility improvements (aria labels, focus states).

If you want any of the above, tell me which one and I'll implement it.
