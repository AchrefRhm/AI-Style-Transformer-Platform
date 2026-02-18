import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { StylePreset } from '../types/database';

export function useStylePresets() {
  const [presets, setPresets] = useState<StylePreset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPresets();
  }, []);

  async function fetchPresets() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('style_presets')
        .select('*')
        .order('is_default', { ascending: false })
        .order('name');

      if (error) throw error;
      setPresets(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch presets');
    } finally {
      setLoading(false);
    }
  }

  async function toggleFavorite(id: string) {
    const preset = presets.find(p => p.id === id);
    if (!preset) return;

    try {
      const { error } = await supabase
        .from('style_presets')
        .update({ is_favorite: !preset.is_favorite })
        .eq('id', id);

      if (error) throw error;

      setPresets(presets.map(p =>
        p.id === id ? { ...p, is_favorite: !p.is_favorite } : p
      ));
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  }

  return { presets, loading, error, refetch: fetchPresets, toggleFavorite };
}
