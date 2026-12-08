import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchGames } from '../services/gamesApi';
import GameItem from '../components/GameItem';

export default function GamesPage() {
  const [searchParams] = useSearchParams();
  const year = searchParams.get('year');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchGames(year)
      .then((data) => {
        if (!cancelled) setGames(data);
      })
      .catch((err) => {
        console.error('Error fetching games:', err);
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Ignore the response if the year changed before it arrived
    return () => {
      cancelled = true;
    };
  }, [year]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>{year ? `Games from ${year}` : 'All Games'}</h1>
      {games.length === 0 ? (
        <p>No games found.</p>
      ) : (
        <ul>
          {games.map((game, index) => (
            <GameItem key={game.id ?? `${game.Game}-${game.Year}-${index}`} game={game} />
          ))}
        </ul>
      )}
    </div>
  );
}
