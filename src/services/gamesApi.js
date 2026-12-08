const GAMES_URL = 'http://fs1.co.il/bus/xbox1.php';

/**
 * Fetches the Xbox games list, optionally filtered by release year.
 * The API sometimes ignores the year filter, so results are filtered again here.
 */
export async function fetchGames(year) {
  const url = new URL(GAMES_URL);
  if (year) {
    url.searchParams.append('year', year);
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`HTTP status ${response.status}`);
  }

  const games = await response.json();
  return year ? games.filter((game) => String(game.Year) === String(year)) : games;
}
