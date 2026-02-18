import { History, Star, Trash2, X, Clock } from 'lucide-react';
import type { TransformationHistory } from '../types/database';

interface HistorySidebarProps {
  transformations: TransformationHistory[];
  onClose: () => void;
  onSelect: (transformation: TransformationHistory) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HistorySidebar({
  transformations,
  onClose,
  onSelect,
  onToggleFavorite,
  onDelete
}: HistorySidebarProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 animate-slide-in-right">
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <History className="w-6 h-6" />
          <div>
            <h2 className="text-xl font-bold">History</h2>
            <p className="text-xs text-blue-200">{transformations.length} transformations</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {transformations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <History className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-center">No transformations yet</p>
            <p className="text-xs text-center mt-2">Your transformation history will appear here</p>
          </div>
        ) : (
          transformations.map((transformation) => (
            <div
              key={transformation.id}
              className="bg-slate-50 border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group"
              onClick={() => onSelect(transformation)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                    {transformation.style_name}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    {formatDate(transformation.created_at)}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(transformation.id);
                    }}
                    className="p-1 hover:bg-yellow-100 rounded transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        transformation.is_favorite
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-slate-400'
                      }`}
                    />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(transformation.id);
                    }}
                    className="p-1 hover:bg-red-100 rounded transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2 mb-2">
                {transformation.original_text}
              </p>
              <p className="text-xs text-slate-500 line-clamp-2 italic">
                → {transformation.transformed_text}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
