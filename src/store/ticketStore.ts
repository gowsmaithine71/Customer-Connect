import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  customerName: string;
  customerEmail: string;
  assignedTo?: string;
  createdAt: number;
  updatedAt: number;
  slaDeadline?: number;
  tags: string[];
}

interface TicketStore {
  tickets: Ticket[];
  addTicket: (ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  deleteTicket: (id: string) => void;
  setTickets: (tickets: Ticket[]) => void;
  getTicketById: (id: string) => Ticket | undefined;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

const calculateSLA = (priority: TicketPriority): number => {
  const now = Date.now();
  const slaHours: Record<TicketPriority, number> = {
    critical: 4,
    high: 24,
    medium: 48,
    low: 72,
  };
  return now + slaHours[priority] * 60 * 60 * 1000;
};

const initialTickets: Ticket[] = [
  {
    id: generateId(),
    title: 'Login issues on mobile app',
    description: 'Users unable to login via mobile application',
    priority: 'high',
    status: 'open',
    customerName: 'John Smith',
    customerEmail: 'john@example.com',
    assignedTo: 'Support Team',
    createdAt: Date.now() - 3600000,
    updatedAt: Date.now() - 3600000,
    slaDeadline: calculateSLA('high'),
    tags: ['mobile', 'authentication', 'urgent'],
  },
  {
    id: generateId(),
    title: 'Dashboard not loading',
    description: 'Dashboard shows blank screen after login',
    priority: 'critical',
    status: 'in_progress',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah@example.com',
    assignedTo: 'Engineering Team',
    createdAt: Date.now() - 7200000,
    updatedAt: Date.now() - 1800000,
    slaDeadline: calculateSLA('critical'),
    tags: ['dashboard', 'bug', 'critical'],
  },
  {
    id: generateId(),
    title: 'Feature request: Dark mode',
    description: 'Add dark mode option to the application',
    priority: 'low',
    status: 'open',
    customerName: 'Mike Brown',
    customerEmail: 'mike@example.com',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
    slaDeadline: calculateSLA('low'),
    tags: ['feature-request', 'ui'],
  },
  {
    id: generateId(),
    title: 'API rate limit errors',
    description: 'Getting 429 errors on API calls',
    priority: 'high',
    status: 'resolved',
    customerName: 'Emily Davis',
    customerEmail: 'emily@example.com',
    assignedTo: 'Backend Team',
    createdAt: Date.now() - 172800000,
    updatedAt: Date.now() - 86400000,
    tags: ['api', 'performance'],
  },
  {
    id: generateId(),
    title: 'Data export not working',
    description: 'Export to CSV functionality broken',
    priority: 'medium',
    status: 'open',
    customerName: 'Chris Wilson',
    customerEmail: 'chris@example.com',
    createdAt: Date.now() - 43200000,
    updatedAt: Date.now() - 43200000,
    slaDeadline: calculateSLA('medium'),
    tags: ['export', 'data'],
  },
];

export const useTicketStore = create<TicketStore>()(
  persist(
    (set, get) => ({
      tickets: initialTickets,

      addTicket: (ticketData) =>
        set((state) => ({
          tickets: [
            ...state.tickets,
            {
              ...ticketData,
              id: generateId(),
              createdAt: Date.now(),
              updatedAt: Date.now(),
              slaDeadline: calculateSLA(ticketData.priority),
            },
          ],
        })),

      updateTicket: (id, updates) =>
        set((state) => ({
          tickets: state.tickets.map((ticket) =>
            ticket.id === id
              ? { ...ticket, ...updates, updatedAt: Date.now() }
              : ticket
          ),
        })),

      deleteTicket: (id) =>
        set((state) => ({
          tickets: state.tickets.filter((ticket) => ticket.id !== id),
        })),

      setTickets: (tickets) => set({ tickets }),

      getTicketById: (id) => get().tickets.find((ticket) => ticket.id === id),
    }),
    {
      name: 'emosupport-tickets',
    }
  )
);
