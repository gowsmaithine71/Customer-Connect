import React from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  Users,
  Zap
} from 'lucide-react';
import { useTicketStore } from '../../store/ticketStore';
import { useAnalyticsStore } from '../../store/analyticsStore';
import './Dashboard.css';

const stats = [
  { 
    label: 'Total Tickets', 
    value: '156', 
    change: '+12%', 
    icon: Ticket,
    color: '#6366f1'
  },
  { 
    label: 'Resolved', 
    value: '124', 
    change: '+8%', 
    icon: CheckCircle,
    color: '#10b981'
  },
  { 
    label: 'Avg. Resolution', 
    value: '4.2h', 
    change: '-15%', 
    icon: Clock,
    color: '#f59e0b'
  },
  { 
    label: 'SLA Compliance', 
    value: '94.5%', 
    change: '+2%', 
    icon: TrendingUp,
    color: '#8b5cf6'
  },
];

const recentActivity = [
  { id: 1, action: 'Ticket #1234 assigned to Support Team', time: '2 min ago' },
  { id: 2, action: 'Ticket #1233 marked as resolved', time: '15 min ago' },
  { id: 3, action: 'New high priority ticket created', time: '28 min ago' },
  { id: 4, action: 'SLA warning: Ticket #1232 approaching deadline', time: '45 min ago' },
  { id: 5, action: 'Ticket #1231 reassigned to Engineering', time: '1 hour ago' },
];

export default function Overview() {
  const tickets = useTicketStore((state) => state.tickets);
  const { slaCompliance, avgResolutionTime } = useAnalyticsStore();

  const openTickets = tickets.filter(t => t.status === 'open').length;
  const inProgressTickets = tickets.filter(t => t.status === 'in_progress').length;
  const resolvedToday = tickets.filter(t => t.status === 'resolved').length;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening with your support team.</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-icon" style={{ background: `${stat.color}20` }}>
              <stat.icon size={24} style={{ color: stat.color }} />
            </div>
            <div className="stat-content">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-change" style={{ color: stat.change.startsWith('+') ? '#10b981' : '#ef4444' }}>
                {stat.change} from last week
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <motion.div 
          className="quick-stat-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="quick-stat-header">
            <Zap size={20} />
            <h3>Quick Actions</h3>
          </div>
          <div className="quick-stat-buttons">
            <button className="action-btn">Create Ticket</button>
            <button className="action-btn secondary">View Reports</button>
          </div>
        </motion.div>

        <motion.div 
          className="quick-stat-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="quick-stat-header">
            <AlertTriangle size={20} />
            <h3>Active Tickets</h3>
          </div>
          <div className="ticket-breakdown">
            <div className="ticket-row">
              <span className="ticket-status open"></span>
              <span>Open</span>
              <span className="ticket-count">{openTickets}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-status progress"></span>
              <span>In Progress</span>
              <span className="ticket-count">{inProgressTickets}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-status resolved"></span>
              <span>Resolved Today</span>
              <span className="ticket-count">{resolvedToday}</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="quick-stat-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="quick-stat-header">
            <Users size={20} />
            <h3>Team Performance</h3>
          </div>
          <div className="team-stats">
            <div className="team-stat">
              <span>Support Team</span>
              <span className="team-value">85%</span>
            </div>
            <div className="team-stat">
              <span>Engineering</span>
              <span className="team-value">92%</span>
            </div>
            <div className="team-stat">
              <span>Sales</span>
              <span className="team-value">78%</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div 
        className="activity-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h2>Recent Activity</h2>
        <div className="activity-list">
          {recentActivity.map((item) => (
            <div key={item.id} className="activity-item">
              <div className="activity-dot" />
              <div className="activity-content">
                <p>{item.action}</p>
                <span>{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
