import { Heart, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white border-t border-blue-800/30 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <span>Created with</span>
            <Heart className="w-4 h-4 text-red-400 fill-red-400 animate-pulse" />
            <span>by</span>
            <a
              href="https://github.com/achrefrhouma"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Achref Rhouma
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/achrefrhouma"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/achrefrhouma"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center space-y-2">
            <p className="text-xs text-blue-200">
              AI Style Transformer - Transform your text with the power of AI
            </p>
            <p className="text-xs text-blue-300/50">
              Licensed under MIT License - Free to use and modify
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
