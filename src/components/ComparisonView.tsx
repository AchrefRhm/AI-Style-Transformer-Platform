import { ArrowRight } from 'lucide-react';
import { TextEditor } from './TextEditor';
import { TransformedOutput } from './TransformedOutput';

interface ComparisonViewProps {
  originalText: string;
  transformedText: string;
  onOriginalChange: (value: string) => void;
  loading?: boolean;
  styleName?: string;
}

export function ComparisonView({
  originalText,
  transformedText,
  onOriginalChange,
  loading,
  styleName
}: ComparisonViewProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 transition-all hover:shadow-2xl">
        <TextEditor
          value={originalText}
          onChange={onOriginalChange}
          label="Original Text"
          placeholder="Type or paste your text here to transform it..."
        />
      </div>

      <div className="hidden lg:flex items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse"></div>
          <ArrowRight className="w-12 h-12 text-blue-600 relative z-10 animate-bounce-horizontal" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-xl border border-blue-200 p-6 transition-all hover:shadow-2xl lg:col-start-2">
        <TransformedOutput
          value={transformedText}
          loading={loading}
          styleName={styleName}
        />
      </div>
    </div>
  );
}
