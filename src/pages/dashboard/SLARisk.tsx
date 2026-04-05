import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, User, ArrowRight } from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import './Dashboard.css';

export default function SLARisk() {
  const tickets = useTicketStore((state) => state.tickets);

  const now = Date.now();

  const atRiskTickets = tickets.filter(ticket => {
    if (!ticket.slaDeadline) return false;
    const timeRemaining = ticket.slaDeadline - now;
    return timeRemaining > 0 && timeRemaining < 4 * 60 * 60 * 1000; // Less than 4 hours
  });

  const breachedTickets = tickets.filter(ticket => {
    if (!ticket.slaDeadline) return false;
    return ticket.slaDeadline < now && ticket.status !== 'resolved' && ticket.status !== 'closed';
  });

  const formatTimeRemaining = (deadline: number) => {
    const remaining = deadline - now;
    if (remaining < 0) return 'Breached';
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m remaining`;
    }
    return `${minutes}m remaining`;
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>SLA Risk Management</h1>
        <p>Monitor tickets approaching their SLA deadlines.</p>
      </div>

      {/* Summary Stats */}
      <div className="stats-grid">
        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-content">
            <span className="stat-label">At Risk</span>
            <span className="stat-value" style={{ color: '#f59e0b' }}>{atRiskTickets.length}</span>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-content">
            <span className="stat-label">Breached</span>
            <span className="stat-value" style={{ color: '#ef4444' }}>{breachedTickets.length}</span>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-content">
            <span className="stat-label">Total with SLA</span>
            <span className="stat-value">{tickets.filter(t => t.slaDeadline).length}</span>
          </div>
        </motion.div>

        <motion.div 
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-content">
            <span className="stat-label">On Track</span>
            <span className="stat-value" style={{ color: '#10b981' }}>
              {tickets.filter(t => {
                if (!t.slaDeadline) return true;
                return t.slaDeadline > now + 4 * 60 * 60 * 1000;
              }).length}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Breached Tickets */}
      {breachedTickets.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={20} style={{ color: '#ef4444' }} />
            Breached Tickets
          </h2>
          <div className="sla-alerts">
            {breachedTickets.map(ticket => (
              <div key={ticket.id} className="sla-alert">
                <div className="alert-icon">
                  <AlertTriangle size={24} />
                </div>
                <div className="alert-content">
                  <h4>{ticket.title}</h4>
                  <p>{ticket.description}</p>
                  <div className="alert-time">
                    <Clock size={14} style={{ marginRight: '4px' }} />
                    Breached {Math.abs(Math.floor((ticket.slaDeadline! - now) / (1000 * 60 * 60)))}h ago
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <User size={16} />
                  <span>{ticket.assignedTo || 'Unassigned'}</span>
                  <button className="action-icon-btn">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* At Risk Tickets */}
      {atRiskTickets.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ marginTop: '32px' }}
        >
          <h2 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={20} style={{ color: '#f59e0b' }} />
            At Risk (Less than 4 hours)
          </h2>
          <div className="sla-alerts">
            {atRiskTickets.map(ticket => (
              <div key={ticket.id} className="sla-alert warning">
                <div className="alert-icon">
                  <Clock size={24} />
                </div>
                <div className="alert-content">
                  <h4>{ticket.title}</h4>
                  <p>{ticket.description}</p>
                  <div className="alert-time">
                    <Clock size={14} style={{ marginRight: '4px' }} />
                    {formatTimeRemaining(ticket.slaDeadline!)}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <User size={16} />
                  <span>{ticket.assignedTo || 'Unassigned'}</span>
                  <button className="action-icon-btn">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {breachedTickets.length === 0 && atRiskTickets.length === 0 && (
        <motion.div
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', padding: '48px' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
          <h3>All Tickets On Track</h3>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '8px' }}>
            No tickets are currently at risk of breaching their SLA.
          </p>
        </motion.div>
      )}
    </div>
  );
}
