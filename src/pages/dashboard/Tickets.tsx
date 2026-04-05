import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { useTicketStore, Ticket, TicketPriority, TicketStatus } from '../../store/ticketStore';
import './Dashboard.css';

export default function Tickets() {
  const tickets = useTicketStore((state) => state.tickets);
  const deleteTicket = useTicketStore((state) => state.deleteTicket);
  const updateTicket = useTicketStore((state) => state.updateTicket);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<TicketPriority | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date');

  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    if (searchQuery) {
      result = result.filter(ticket =>
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.customerName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (priorityFilter !== 'all') {
      result = result.filter(ticket => ticket.priority === priorityFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter(ticket => ticket.status === statusFilter);
    }

    if (sortBy === 'date') {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else {
      const priorityOrder: Record<TicketPriority, number> = {
        critical: 4,
        high: 3,
        medium: 2,
        low: 1,
      };
      result.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    }

    return result;
  }, [tickets, searchQuery, priorityFilter, statusFilter, sortBy]);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this ticket?')) {
      deleteTicket(id);
    }
  };

  const getPriorityClass = (priority: TicketPriority) => {
    return `priority-badge ${priority}`;
  };

  const getStatusClass = (status: TicketStatus) => {
    return `status-badge ${status}`;
  };

  return (
    <div className="dashboard-page">
      <div className="tickets-header">
        <h1>Tickets</h1>
        <div className="tickets-actions">
          <div className="search-input">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <select 
            className="filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as TicketPriority | 'all')}
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as TicketStatus | 'all')}
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>

          <select 
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'priority')}
          >
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>

          <button className="add-ticket-btn">
            <Plus size={18} />
            Add Ticket
          </button>
        </div>
      </div>

      <motion.div 
        className="tickets-table"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="table-header">
          <span>Ticket</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Customer</span>
          <span>Assigned</span>
          <span>Actions</span>
        </div>

        {filteredTickets.map((ticket) => (
          <div key={ticket.id} className="table-row">
            <div className="ticket-info">
              <h4>{ticket.title}</h4>
              <p>{ticket.description.substring(0, 60)}...</p>
            </div>
            <span className={getPriorityClass(ticket.priority)}>
              {ticket.priority}
            </span>
            <span className={getStatusClass(ticket.status)}>
              {ticket.status.replace('_', ' ')}
            </span>
            <span>{ticket.customerName}</span>
            <span>{ticket.assignedTo || 'Unassigned'}</span>
            <div className="table-actions">
              <button className="action-icon-btn" title="View">
                <Eye size={16} />
              </button>
              <button className="action-icon-btn" title="Edit">
                <Edit size={16} />
              </button>
              <button 
                className="action-icon-btn danger" 
                title="Delete"
                onClick={() => handleDelete(ticket.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
