import { Wand2, Loader2 } from 'lucide-react';

interface TransformButtonProps {
  onClick: () => void;
  loading: boolean;
  disabled: boolean;
}

export function TransformButton({ onClick, loading, disabled }: TransformButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-lg
        flex items-center justify-center gap-3 transition-all duration-300
        ${disabled || loading
          ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
          : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
        }
      `}
    >
      {loading ? (
        <>
          <Loader2 className="w-6 h-6 animate-spin" />
          Transforming...
        </>
      ) : (
        <>
          <Wand2 className="w-6 h-6" />
          Transform Text
        </>
      )}
    </button>
  );
}
