# Xbox Games Catalog

A small React app for browsing Xbox games. It shows the list of games, and lets you narrow it down to a single release year.

![Xbox Games Catalog](docs/screenshot.png)

> The games API is served over plain HTTP only, so the app runs locally (`npm run dev`) rather than as an HTTPS live demo.

For each game it shows the name, genre and year, plus links to the developer, the publisher and the platform.

## Use it

| Address            | What you see                    |
| ------------------ | ------------------------------- |
| `/games`           | All games                       |
| `/games?year=2021` | Only the games released in 2021 |

The home page (`/`) and any unknown address lead to `/games`.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # opens http://localhost:5173/
```

Other commands:

```bash
npm test         # runs the tests
npm run build    # a production build in the build/ folder
```

## How it is built

- **React 18** with **React Router 6** (one page, `/games`).
- **Vite** for the dev server and build, **Vitest** for tests.
- The games come from a public API: `http://fs1.co.il/bus/xbox1.php` (with an optional `year` parameter).
  The request is made in `src/services/gamesApi.js`.

```
src/
  App.js                routes
  pages/GamesPage.js      the games page (loading, error and list)
  components/GameItem.js  one game in the list
  services/gamesApi.js    the call to the games API
  App.test.js           tests: the list is shown, and errors are shown
```

## Tests

`npm test` checks that the home page opens the list and shows each game, and that a failed request shows an error message.

## Good to know

The games API is served over plain `http`. A browser may block it when this app is hosted on an `https` address.
