function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function GameItem({ game }) {
  return (
    <li>
      <ExternalLink href={game.GameLink}>{game.Game}</ExternalLink> ({game.Genre}, {game.Year})
      <br />
      Developer: <ExternalLink href={game.DevLink}>{game.Dev}</ExternalLink>
      <br />
      Publisher: <ExternalLink href={game.PublisherLink}>{game.Publisher}</ExternalLink>
      <br />
      Platform: <ExternalLink href={game.PlatformLink}>{game.Platform}</ExternalLink>
    </li>
  );
}
