import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { TransformationHistory } from '../types/database';

export function useTransformations() {
  const [transformations, setTransformations] = useState<TransformationHistory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTransformations();
  }, []);

  async function fetchTransformations() {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setTransformations([]);
        return;
      }

      const { data, error } = await supabase
        .from('transformation_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setTransformations(data || []);
    } catch (err) {
      console.error('Failed to fetch transformations:', err);
    } finally {
      setLoading(false);
    }
  }

  async function saveTransformation(
    originalText: string,
    transformedText: string,
    styleName: string,
    presetId: string | null
  ) {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) return;

      const { error } = await supabase
        .from('transformation_history')
        .insert({
          user_id: user.id,
          original_text: originalText,
          transformed_text: transformedText,
          style_name: styleName,
          preset_id: presetId,
          is_favorite: false
        });

      if (error) throw error;
      await fetchTransformations();
    } catch (err) {
      console.error('Failed to save transformation:', err);
    }
  }

  async function toggleFavorite(id: string) {
    const transformation = transformations.find(t => t.id === id);
    if (!transformation) return;

    try {
      const { error } = await supabase
        .from('transformation_history')
        .update({ is_favorite: !transformation.is_favorite })
        .eq('id', id);

      if (error) throw error;

      setTransformations(transformations.map(t =>
        t.id === id ? { ...t, is_favorite: !t.is_favorite } : t
      ));
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  }

  async function deleteTransformation(id: string) {
    try {
      const { error } = await supabase
        .from('transformation_history')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setTransformations(transformations.filter(t => t.id !== id));
    } catch (err) {
      console.error('Failed to delete transformation:', err);
    }
  }

  return {
    transformations,
    loading,
    saveTransformation,
    toggleFavorite,
    deleteTransformation,
    refetch: fetchTransformations
  };
}
