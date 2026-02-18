export interface Database {
  public: {
    Tables: {
      style_presets: {
        Row: StylePreset;
        Insert: Omit<StylePreset, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<StylePreset, 'id' | 'created_at'>>;
      };
      transformation_history: {
        Row: TransformationHistory;
        Insert: Omit<TransformationHistory, 'id' | 'created_at'>;
        Update: Partial<Omit<TransformationHistory, 'id' | 'created_at'>>;
      };
    };
  };
}

export interface StylePreset {
  id: string;
  name: string;
  description: string | null;
  prompt_template: string;
  icon: string;
  color: string;
  is_default: boolean;
  user_id: string | null;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}

export interface TransformationHistory {
  id: string;
  user_id: string | null;
  original_text: string;
  transformed_text: string;
  style_name: string;
  preset_id: string | null;
  is_favorite: boolean;
  created_at: string;
}
