import { JoinScreen } from '@/features/join/JoinScreen';
import { useGameStore } from '@/store/game-store';

export function App() {
  const status = useGameStore((s) => s.status);
  const selfId = useGameStore((s) => s.selfId);
  const players = useGameStore((s) => s.players);

  if (status !== 'connected' || !selfId) return <JoinScreen />;

  const me = players[selfId];
  return (
    <main className="bg-highlight text-outline font-pixel flex min-h-screen flex-col items-center justify-center gap-6 text-xs">
      <p>connected as {me?.name}</p>
      <ul className="flex flex-col gap-2">
        {Object.values(players).map((p) => (
          <li key={p.id}>
            {p.name} ({p.x}, {p.y}) facing {p.facing}
          </li>
        ))}
      </ul>
    </main>
  );
}
