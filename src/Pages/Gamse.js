import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ApiHw from '../components/ApiHw';

function Gamse() {
  let [searchParams] = useSearchParams();
  const yearQuery = searchParams.get('year');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    ApiHw.fetchGamesByYear(yearQuery)
      .then(data => {
        const filteredGames = yearQuery
          ? data.filter(game => String(game.Year) === yearQuery)
          : data;
        setGames(filteredGames);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching games:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [yearQuery]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>{yearQuery ? `Games from ${yearQuery}` : 'All Games'}</h1>
      <ul>
        {games.map((game, index) => (
          // The API has no id field, so build a stable key from the game data
          <li key={game.id ?? `${game.Game}-${game.Year}-${index}`}>
            <a href={game.GameLink} target="_blank" rel="noopener noreferrer">{game.Game}</a> 
            ({game.Genre}, {game.Year})
            <br />
            Developer: <a href={game.DevLink} target="_blank" rel="noopener noreferrer">{game.Dev}</a>
            <br />
            Publisher: <a href={game.PublisherLink} target="_blank" rel="noopener noreferrer">{game.Publisher}</a>
            <br />
            Platform: <a href={game.PlatformLink} target="_blank" rel="noopener noreferrer">{game.Platform}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Gamse;
