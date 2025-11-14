import players from "../data-sources/player";
import Player from "./Player";

export default function PlayerLists() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
      {players.map((player, index) => (
        <main className="" key={index}>
          <Player {...player} />
        </main>
      ))}
    </div>
  );
}
