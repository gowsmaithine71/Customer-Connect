import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, RotateCcw, Save } from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';
import './Dashboard.css';

export default function Settings() {
  const { weights, updateWeight, resetWeights, getTotalWeight } = useSettingsStore();
  const totalWeight = getTotalWeight();
  const isValid = totalWeight === 100;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Configure your EmoSupport AI prediction weights.</p>
      </div>

      <motion.div 
        className="settings-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Priority Weights */}
        <div className="settings-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <SettingsIcon size={20} style={{ color: 'var(--color-primary)' }} />
            <h3>Prediction Weights</h3>
          </div>

          {weights.map((weight) => (
            <div key={weight.id} className="weight-item">
              <div className="weight-info">
                <h4>{weight.name}</h4>
                <p>{weight.description}</p>
              </div>
              <div className="weight-control">
                <input
                  type="number"
                  className="weight-input"
                  value={weight.value}
                  onChange={(e) => updateWeight(weight.id, parseInt(e.target.value) || 0)}
                  min={0}
                  max={100}
                />
                <span>%</span>
              </div>
            </div>
          ))}

          <div className="total-weight">
            <span>Total Weight</span>
            <span className={`weight-value ${isValid ? 'valid' : 'invalid'}`}>
              {totalWeight}%
            </span>
          </div>

          {!isValid && (
            <p style={{ color: 'var(--color-error)', fontSize: '13px', marginTop: '8px' }}>
              Total weight must equal 100%
            </p>
          )}

          <div className="settings-actions">
            <button className="action-btn" disabled={!isValid}>
              <Save size={16} style={{ marginRight: '8px' }} />
              Save Changes
            </button>
            <button className="action-btn secondary" onClick={resetWeights}>
              <RotateCcw size={16} style={{ marginRight: '8px' }} />
              Reset to Default
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card">
          <h3>Notification Settings</h3>
          
          <div className="weight-item">
            <div className="weight-info">
              <h4>Email Notifications</h4>
              <p>Receive email alerts for important updates</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>

          <div className="weight-item">
            <div className="weight-info">
              <h4>SLA Alerts</h4>
              <p>Get notified when tickets approach SLA deadline</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>

          <div className="weight-item">
            <div className="weight-info">
              <h4>Assignment Notifications</h4>
              <p>Notify when new tickets are assigned</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>

          <div className="weight-item">
            <div className="weight-info">
              <h4>Daily Summary</h4>
              <p>Receive daily ticket summary report</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" style={{ width: '18px', height: '18px' }} />
            </label>
          </div>
        </div>

        {/* AI Configuration */}
        <div className="settings-card">
          <h3>AI Configuration</h3>
          
          <div className="weight-item">
            <div className="weight-info">
              <h4>Auto-Routing</h4>
              <p>Automatically route tickets to best agent</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>

          <div className="weight-item">
            <div className="weight-info">
              <h4>Sentiment Analysis</h4>
              <p>Analyze customer sentiment in tickets</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>

          <div className="weight-item">
            <div className="weight-info">
              <h4>Priority Auto-Calculation</h4>
              <p>Automatically calculate ticket priority</p>
            </div>
            <label style={{ display: 'flex', alignItems: 'center' }}>
              <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px' }} />
            </label>
          </div>
        </div>

        {/* SLA Settings */}
        <div className="settings-card">
          <h3>SLA Thresholds</h3>
          
          <div className="input-group" style={{ marginBottom: '16px' }}>
            <label>Critical Priority SLA (hours)</label>
            <input type="number" defaultValue={4} min={1} max={24} />
          </div>

          <div className="input-group" style={{ marginBottom: '16px' }}>
            <label>High Priority SLA (hours)</label>
            <input type="number" defaultValue={24} min={1} max={72} />
          </div>

          <div className="input-group" style={{ marginBottom: '16px' }}>
            <label>Medium Priority SLA (hours)</label>
            <input type="number" defaultValue={48} min={1} max={168} />
          </div>

          <div className="input-group">
            <label>Low Priority SLA (hours)</label>
            <input type="number" defaultValue={72} min={1} max={336} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
