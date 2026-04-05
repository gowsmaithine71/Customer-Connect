import { create } from 'zustand';

export interface AnalyticsData {
  date: string;
  tickets: number;
  resolved: number;
  avgResponseTime: number;
  customerSatisfaction: number;
}

export interface PriorityDistribution {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

interface AnalyticsStore {
  analyticsData: AnalyticsData[];
  priorityDistribution: PriorityDistribution;
  slaCompliance: number;
  avgResolutionTime: number;
  setAnalyticsData: (data: AnalyticsData[]) => void;
}

const generateMockAnalytics = (): AnalyticsData[] => {
  const data: AnalyticsData[] = [];
  const today = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const baseTickets = 20 + Math.floor(Math.random() * 30);
    const resolved = Math.floor(baseTickets * (0.7 + Math.random() * 0.25));
    
    data.push({
      date: date.toISOString().split('T')[0],
      tickets: baseTickets,
      resolved,
      avgResponseTime: 2 + Math.random() * 6,
      customerSatisfaction: 3.5 + Math.random() * 1.5,
    });
  }
  
  return data;
};

export const useAnalyticsStore = create<AnalyticsStore>((set) => ({
  analyticsData: generateMockAnalytics(),
  priorityDistribution: {
    critical: 8,
    high: 25,
    medium: 42,
    low: 25,
  },
  slaCompliance: 94.5,
  avgResolutionTime: 4.2,
  
  setAnalyticsData: (data) => set({ analyticsData: data }),
}));
