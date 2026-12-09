# ToDoListApp

A free task manager for the web. Live at **[www.todolistapp.dev](https://www.todolistapp.dev)**; try it without signing up with **Try the demo**.

This repository is the web app (Angular). The API lives in [ToDoListAppAPI](https://github.com/JulenZZZ/ToDoListAppAPI).

## Features

**Tasks**
- Due dates, with overdue and due-today tasks marked.
- Drag tasks between Pending and Completed, or into your own order, saved in your account; or sort by due date.
- Priorities (low, medium, high) and your own colored labels, with filters for both.
- Subtasks with a progress bar, reordered by dragging or with Alt + arrow keys.
- Repeating tasks (daily, weekdays, weekly, monthly, yearly): completing one moves it to its next date.
- Search across titles, descriptions and subtasks (press `/`), and undo after deleting a task or completing a repeating one.

**Progress**
- Analytics: pending, completed, overdue and due-today counts and the share done.
- Completions per week for the last 12 weeks, the current streak of days in a row and the best one.

**Account**
- Sessions in HttpOnly cookies that renew themselves; lockout after repeated wrong passwords and rate limits on sign-in.
- Email verification and password recovery.
- Profile: change your name and password, download all your data as JSON, delete your account.
- A demo account with sample content in your language, deleted after 24 hours.

**Everywhere**
- English, Spanish and Polish, following the browser language by default.
- Light and dark themes.
- Installable (PWA) and usable offline for reading.
- Works on phones, with keyboard and screen reader support.

## Development server

```bash
npm ci
npm start
```

Then open `http://localhost:4200/`. The app reloads whenever a source file changes.

The app calls the API on its own origin, under `/api`, so the session cookies (HttpOnly) are first-party:

- In development, `ng serve` forwards `/api` to a local API at `https://localhost:7089` (`proxy.conf.json`). Run [ToDoListAppAPI](https://github.com/JulenZZZ/ToDoListAppAPI) with `dotnet run --launch-profile https`.
- In production, Vercel forwards `/api` to the API on Azure (`vercel.json`), which also serves `index.html` for every other route.

## Checks

```bash
npm test               # unit tests (Karma + Jasmine), watching
npm run test:ci        # unit tests once, headless
npm run check:icons    # every icon the app uses is in the icon font of src/index.html
npm run build          # production build in dist/
```

The icon font loads only the icons listed in `icon_names` in `src/index.html`; add a new icon there, in alphabetical order, or it shows its name as text.

## Code layout

- `src/app/components`: tasks (cards, edit dialog, checklist), labels, auth pages, navbar and dialogs.
- `src/app/pages`: profile, settings, help and analytics.
- `src/app/services`: API calls, session, language and theme.
- `src/app/i18n/translations.ts`: every text in English, Spanish and Polish.

## Continuous integration and deployment

GitHub Actions (`.github/workflows/ci.yml`) installs, checks the icons, runs the tests and builds on every push and pull request. Vercel deploys `main` to www.todolistapp.dev.
