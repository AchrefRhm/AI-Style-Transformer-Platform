import { Sparkles, History, Menu, X } from 'lucide-react';

interface HeaderProps {
  onToggleHistory: () => void;
  showHistory: boolean;
}

export function Header({ onToggleHistory, showHistory }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white border-b border-blue-800/30 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <Sparkles className="w-8 h-8 relative z-10 text-blue-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
                AI Style Transformer
              </h1>
              <p className="text-xs text-blue-300/70">Transform your words with AI magic</p>
            </div>
          </div>

          <button
            onClick={onToggleHistory}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-lg transition-all hover:scale-105"
          >
            {showHistory ? <X className="w-5 h-5" /> : <History className="w-5 h-5" />}
            <span className="hidden sm:inline">History</span>
          </button>
        </div>
      </div>
    </header>
  );
}
