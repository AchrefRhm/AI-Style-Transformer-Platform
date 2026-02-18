import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StyleSelector } from './components/StyleSelector';
import { ComparisonView } from './components/ComparisonView';
import { TransformButton } from './components/TransformButton';
import { HistorySidebar } from './components/HistorySidebar';
import { useStylePresets } from './hooks/useStylePresets';
import { useTransformations } from './hooks/useTransformations';
import { transformText } from './services/transformService';
import type { StylePreset } from './types/database';
import { AlertCircle, Info } from 'lucide-react';

function App() {
  const [originalText, setOriginalText] = useState('');
  const [transformedText, setTransformedText] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<StylePreset | null>(null);
  const [isTransforming, setIsTransforming] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { presets, loading: presetsLoading, toggleFavorite: togglePresetFavorite } = useStylePresets();
  const {
    transformations,
    saveTransformation,
    toggleFavorite: toggleTransformationFavorite,
    deleteTransformation
  } = useTransformations();

  const handleTransform = async () => {
    if (!selectedPreset || !originalText.trim()) return;

    setError(null);
    setIsTransforming(true);

    try {
      const result = await transformText(originalText, selectedPreset.prompt_template);
      setTransformedText(result);
      await saveTransformation(originalText, result, selectedPreset.name, selectedPreset.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transformation failed');
      console.error('Transformation error:', err);
    } finally {
      setIsTransforming(false);
    }
  };

  const handleSelectHistory = (transformation: typeof transformations[0]) => {
    setOriginalText(transformation.original_text);
    setTransformedText(transformation.transformed_text);
    const preset = presets.find(p => p.id === transformation.preset_id);
    if (preset) setSelectedPreset(preset);
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex flex-col">
      <Header onToggleHistory={() => setShowHistory(!showHistory)} showHistory={showHistory} />

      <main className="flex-1 container mx-auto px-4 py-8 animate-fade-in">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-100 p-6">
            <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-slate-700">
                  <p className="font-semibold mb-1">Welcome to AI Style Transformer!</p>
                  <p>
                    This demo uses simulated AI transformations. For production use with real AI,
                    integrate with OpenAI, Anthropic Claude, or other AI APIs by modifying the
                    <code className="px-1 py-0.5 bg-white rounded text-xs mx-1">transformService.ts</code>
                    file.
                  </p>
                </div>
              </div>
            </div>

            {presetsLoading ? (
              <div className="text-center py-8 text-slate-600">Loading styles...</div>
            ) : (
              <StyleSelector
                presets={presets}
                selectedPreset={selectedPreset}
                onSelectPreset={setSelectedPreset}
                onToggleFavorite={togglePresetFavorite}
              />
            )}
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-blue-100 p-6">
            <ComparisonView
              originalText={originalText}
              transformedText={transformedText}
              onOriginalChange={setOriginalText}
              loading={isTransforming}
              styleName={selectedPreset?.name}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-800">Transformation Error</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          <div className="flex justify-center">
            <TransformButton
              onClick={handleTransform}
              loading={isTransforming}
              disabled={!selectedPreset || !originalText.trim()}
            />
          </div>
        </div>
      </main>

      <Footer />

      {showHistory && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-fade-in"
            onClick={() => setShowHistory(false)}
          />
          <HistorySidebar
            transformations={transformations}
            onClose={() => setShowHistory(false)}
            onSelect={handleSelectHistory}
            onToggleFavorite={toggleTransformationFavorite}
            onDelete={deleteTransformation}
          />
        </>
      )}
    </div>
  );
}

export default App;
