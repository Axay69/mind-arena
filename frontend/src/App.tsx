import { useState } from 'react';
import { Brain, Calculator, LogOut, Play, User } from 'lucide-react';
import type { UserSession } from '@mind-arena/shared';
import { AuthPage } from './pages/AuthPage';
import { VISIBLE_GAMES, type RegisteredGame } from './games/registry';

export default function App() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [activeGame, setActiveGame] = useState<RegisteredGame | null>(null);

  if (!user) {
    return <AuthPage onAuth={setUser} />;
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      {/* Top Navbar */}
      <header className="relative z-20 border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setActiveGame(null)}
            className="flex items-center gap-2 font-bold text-white hover:text-amber-400 transition cursor-pointer"
          >
            <Brain className="w-5 h-5 text-amber-400" />
            <span>Mind Arena</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-200">
              <User className="w-3.5 h-3.5 text-cyan-400" />
              <span>{user.username}</span>
              {user.isGuest && (
                <span className="text-[10px] uppercase text-slate-400">(Guest)</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => { setActiveGame(null); setUser(null); }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {activeGame ? (
        <activeGame.Component onQuit={() => setActiveGame(null)} />
      ) : (
        <main className="max-w-5xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Game Lobby</h1>
            <p className="text-sm text-slate-400 mt-1">
              Select a game to play solo. Online multiplayer rooms coming next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VISIBLE_GAMES.map((game) => (
              <div
                key={game.config.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 flex flex-col justify-between hover:border-amber-500/40 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                      <Calculator className="w-5 h-5 text-amber-400" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
                      {game.config.vibe}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white">{game.config.name}</h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {game.config.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGame(game)}
                  className="mt-5 w-full flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold py-2 text-sm transition cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Play Solo
                </button>
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
