
export interface TrendData {
  id: string;
  name: string;
  category: 'music' | 'marketing' | 'tech';
  growth: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  dataPoints: { time: string; value: number }[];
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timestamp: string;
  url: string;
  summary: string;
  category: string;
  imageUrl?: string;
}

export interface PredictionResult {
  trendName: string;
  confidence: number;
  forecast: string;
  reasoning: string;
  sources: { title: string; uri: string }[];
  id?: string; // Optional ID for saving
  savedAt?: number; // Optional timestamp
}

export type ViewType = 'dashboard' | 'trends' | 'news' | 'insights';
