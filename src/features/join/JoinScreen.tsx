import { useState, type FormEvent } from 'react';
import icon from '@/assets/brand/cafofo-icon-24.png';
import { useGameStore } from '@/store/game-store';

export function JoinScreen() {
  const [name, setName] = useState('');
  const join = useGameStore((s) => s.join);
  const status = useGameStore((s) => s.status);
  const error = useGameStore((s) => s.error);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (name.trim()) join(name.trim());
  }

  return (
    <main className="bg-highlight text-outline flex min-h-screen flex-col items-center justify-center gap-8">
      <img src={icon} alt="Cafofo logo" className="size-32" />
      <h1 className="font-pixel text-roof text-3xl">cafofo</h1>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={20}
          placeholder="your name"
          className="font-pixel border-outline border-4 bg-white px-4 py-3 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={status === 'connecting'}
          className="font-pixel bg-body border-outline border-4 px-6 py-3 text-sm disabled:opacity-50"
        >
          {status === 'connecting' ? 'joining...' : 'join'}
        </button>
      </form>
      {status === 'disconnected' && <p className="font-pixel text-roof text-xs">disconnected</p>}
      {error && <p className="font-pixel text-roof text-xs">{error}</p>}
    </main>
  );
}
