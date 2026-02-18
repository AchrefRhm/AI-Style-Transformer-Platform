import { Sparkles, Copy, Check, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface TransformedOutputProps {
  value: string;
  loading?: boolean;
  styleName?: string;
}

export function TransformedOutput({ value, loading, styleName }: TransformedOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-600" />
          {styleName ? `${styleName} Style` : 'Transformed Text'}
        </h3>
        {value && !loading && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy
              </>
            )}
          </button>
        )}
      </div>

      <div className="flex-1 w-full p-4 border-2 border-blue-200 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 relative overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            <p className="text-sm text-slate-600">Transforming your text with AI magic...</p>
          </div>
        ) : value ? (
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-800 whitespace-pre-wrap leading-relaxed">{value}</p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400 text-sm">
            Your transformed text will appear here
          </div>
        )}

        {!loading && value && (
          <div className="absolute top-2 right-2 opacity-10">
            <Sparkles className="w-16 h-16 text-blue-600" />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
        <span>{charCount} characters</span>
        <span>{wordCount} words</span>
      </div>
    </div>
  );
}
