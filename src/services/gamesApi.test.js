import { fetchGames } from './gamesApi';

const games = [
  { Game: 'A', Year: 2005 },
  { Game: 'B', Year: 2010 },
];

beforeEach(() => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(games) }));
});

test('returns all games without a year', async () => {
  expect(await fetchGames()).toHaveLength(2);
});

test('filters by year and sends it to the API', async () => {
  const result = await fetchGames('2010');
  expect(result.map((g) => g.Game)).toEqual(['B']);
  expect(global.fetch.mock.calls[0][0]).toContain('year=2010');
});

test('throws on HTTP errors', async () => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 503 }));
  await expect(fetchGames()).rejects.toThrow('HTTP status 503');
});
