import { render, screen } from '@testing-library/react';
import App from './App';

const GAMES = [
  {
    id: 1,
    Game: 'Halo Infinite',
    Genre: 'Shooter',
    Year: 2021,
    GameLink: '#',
    Dev: '343 Industries',
    DevLink: '#',
    Publisher: 'Xbox Game Studios',
    PublisherLink: '#',
    Platform: 'Xbox Series X',
    PlatformLink: '#',
  },
];

beforeEach(() => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve(GAMES) }));
});

test('the home page opens the games list and shows each game', async () => {
  render(<App />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(await screen.findByText('All Games')).toBeInTheDocument();
  expect(screen.getByText('Halo Infinite')).toBeInTheDocument();
  expect(screen.getByText('343 Industries')).toBeInTheDocument();
});

test('shows an error message when the request fails', async () => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 }));
  jest.spyOn(console, 'error').mockImplementation(() => {});
  render(<App />);
  expect(await screen.findByText(/Error: HTTP status 500/)).toBeInTheDocument();
});
