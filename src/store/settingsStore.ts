import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WeightConfig {
  id: string;
  name: string;
  value: number;
  description: string;
}

interface SettingsStore {
  weights: WeightConfig[];
  updateWeight: (id: string, value: number) => void;
  resetWeights: () => void;
  getTotalWeight: () => number;
}

const defaultWeights: WeightConfig[] = [
  { id: 'sentiment', name: 'Sentiment Analysis', value: 25, description: 'Weight for emotional tone detection' },
  { id: 'priority', name: 'Priority Score', value: 30, description: 'Weight for urgency calculation' },
  { id: 'history', name: 'Customer History', value: 20, description: 'Weight for past interactions' },
  { id: 'keywords', name: 'Keyword Matching', value: 15, description: 'Weight for key phrase detection' },
  { id: 'sla', name: 'SLA Status', value: 10, description: 'Weight for time-sensitive issues' },
];

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      weights: defaultWeights,

      updateWeight: (id, value) =>
        set((state) => ({
          weights: state.weights.map((w) =>
            w.id === id ? { ...w, value: Math.max(0, Math.min(100, value)) } : w
          ),
        })),

      resetWeights: () => set({ weights: defaultWeights }),

      getTotalWeight: () => {
        const { weights } = get();
        return weights.reduce((total, w) => total + w.value, 0);
      },
    }),
    {
      name: 'emosupport-settings',
    }
  )
);
