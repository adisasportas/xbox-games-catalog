function ExternalLink({ href, children }) {
  if (!href) return <>{children}</>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function GameItem({ game }) {
  return (
    <li className="game-card">
      <span className="game-title">
        <ExternalLink href={game.GameLink}>{game.Game}</ExternalLink>
      </span>
      <span className="game-meta">
        ({game.Genre}, {game.Year})
      </span>
      Developer: <ExternalLink href={game.DevLink}>{game.Dev}</ExternalLink>
      <br />
      Publisher: <ExternalLink href={game.PublisherLink}>{game.Publisher}</ExternalLink>
      <br />
      Platform: <ExternalLink href={game.PlatformLink}>{game.Platform}</ExternalLink>
    </li>
  );
}
