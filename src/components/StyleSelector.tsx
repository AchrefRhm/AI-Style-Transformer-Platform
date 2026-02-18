import * as Icons from 'lucide-react';
import type { StylePreset } from '../types/database';
import { Star } from 'lucide-react';

interface StyleSelectorProps {
  presets: StylePreset[];
  selectedPreset: StylePreset | null;
  onSelectPreset: (preset: StylePreset) => void;
  onToggleFavorite: (id: string) => void;
}

export function StyleSelector({
  presets,
  selectedPreset,
  onSelectPreset,
  onToggleFavorite
}: StyleSelectorProps) {
  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string }>>)[
      iconName.split('-').map((word, i) =>
        i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      ).join('').replace(/^\w/, c => c.toUpperCase())
    ] || Icons.Sparkles;
    return IconComponent;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Icons.Palette className="w-5 h-5 text-blue-600" />
          Choose Your Style
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {presets.map((preset) => {
          const Icon = getIcon(preset.icon);
          const isSelected = selectedPreset?.id === preset.id;

          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`
                relative group p-4 rounded-xl border-2 transition-all duration-300
                ${isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/20 scale-105'
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md hover:scale-102'
                }
              `}
              style={{
                animation: isSelected ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
              }}
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <div
                  className={`
                    p-3 rounded-lg transition-all duration-300
                    ${isSelected ? 'bg-blue-100' : 'bg-slate-100 group-hover:bg-blue-50'}
                  `}
                  style={{
                    backgroundColor: isSelected ? `${preset.color}20` : undefined
                  }}
                >
                  <Icon
                    className="w-6 h-6 transition-transform group-hover:scale-110"
                    style={{ color: preset.color }}
                  />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{preset.name}</p>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {preset.description}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <Icons.Check className="w-4 h-4 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
