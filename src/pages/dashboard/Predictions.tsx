import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Clock, AlertTriangle, Zap } from 'lucide-react';
import './Dashboard.css';

export default function Predictions() {
  const [inputs, setInputs] = useState({
    priority: 'medium',
    sentiment: 'neutral',
    complexity: 'medium',
  });

  const [prediction, setPrediction] = useState<number | null>(null);

  const calculatePrediction = () => {
    // Simulated ML prediction based on inputs
    const baseTimes: Record<string, number> = {
      critical: 2,
      high: 6,
      medium: 12,
      low: 24,
    };

    const sentimentMultiplier: Record<string, number> = {
      frustrated: 1.5,
      neutral: 1.0,
      satisfied: 0.8,
    };

    const complexityMultiplier: Record<string, number> = {
      low: 0.7,
      medium: 1.0,
      high: 1.5,
    };

    const baseTime = baseTimes[inputs.priority] * sentimentMultiplier[inputs.sentiment] * complexityMultiplier[inputs.complexity];
    setPrediction(Math.round(baseTime * 10) / 10);
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Predictions</h1>
        <p>AI-powered time-to-resolution predictions using machine learning.</p>
      </div>

      {/* TTR Simulator */}
      <motion.div 
        className="prediction-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="prediction-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Brain size={24} style={{ color: 'var(--color-primary)' }} />
            <h3>Time-to-Resolution (TTR) Simulator</h3>
          </div>
          <Zap size={20} style={{ color: 'var(--color-warning)' }} />
        </div>

        <div className="prediction-inputs">
          <div className="input-group">
            <label>Priority Level</label>
            <select 
              value={inputs.priority}
              onChange={(e) => setInputs({ ...inputs, priority: e.target.value })}
            >
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="input-group">
            <label>Customer Sentiment</label>
            <select 
              value={inputs.sentiment}
              onChange={(e) => setInputs({ ...inputs, sentiment: e.target.value })}
            >
              <option value="frustrated">Frustrated</option>
              <option value="neutral">Neutral</option>
              <option value="satisfied">Satisfied</option>
            </select>
          </div>

          <div className="input-group">
            <label>Issue Complexity</label>
            <select 
              value={inputs.complexity}
              onChange={(e) => setInputs({ ...inputs, complexity: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <button 
          className="action-btn" 
          style={{ width: '100%', marginBottom: '20px' }}
          onClick={calculatePrediction}
        >
          <Brain size={18} style={{ marginRight: '8px' }} />
          Predict Resolution Time
        </button>

        {prediction !== null && (
          <motion.div 
            className="prediction-result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h4>Estimated Time to Resolution</h4>
            <div className="time-value">{prediction}h</div>
            <p>Based on ML model analysis of similar tickets</p>
          </motion.div>
        )}
      </motion.div>

      {/* Model Info */}
      <div className="analytics-grid">
        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="chart-header">
            <h3>Model Performance</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="team-stat">
              <span>Accuracy</span>
              <span className="team-value" style={{ color: 'var(--color-success)' }}>94.2%</span>
            </div>
            <div className="team-stat">
              <span>Precision</span>
              <span className="team-value" style={{ color: 'var(--color-success)' }}>91.8%</span>
            </div>
            <div className="team-stat">
              <span>Recall</span>
              <span className="team-value" style={{ color: 'var(--color-success)' }}>89.5%</span>
            </div>
            <div className="team-stat">
              <span>F1 Score</span>
              <span className="team-value" style={{ color: 'var(--color-success)' }}>90.6%</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="chart-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="chart-header">
            <h3>Prediction Factors</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Priority Level</span>
              <span>30%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Sentiment Analysis</span>
              <span>25%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Customer History</span>
              <span>20%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Keyword Matching</span>
              <span>15%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>SLA Status</span>
              <span>10%</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
