import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  MessageCircle, 
  Brain, 
  Zap, 
  Shield, 
  TrendingUp,
  ArrowRight,
  Clock,
  Users,
  CheckCircle
} from 'lucide-react';
import './LandingPage.css';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced sentiment analysis detects customer emotions in real-time',
    glow: '#8b5cf6'
  },
  {
    icon: Zap,
    title: 'Instant Responses',
    description: 'Automated ticket routing with smart priority calculation',
    glow: '#f59e0b'
  },
  {
    icon: TrendingUp,
    title: 'Predictive Insights',
    description: 'ML models forecast resolution times and SLA risks',
    glow: '#10b981'
  },
  {
    icon: Shield,
    title: 'SLA Protection',
    description: 'Proactive alerts keep your team ahead of deadlines',
    glow: '#ef4444'
  },
  {
    icon: MessageCircle,
    title: 'Smart Routing',
    description: 'AI matches tickets to best-suited support agents',
    glow: '#3b82f6'
  },
  {
    icon: Users,
    title: 'Team Analytics',
    description: 'Performance metrics and productivity insights',
    glow: '#ec4899'
  }
];

const steps = [
  { number: 1, title: 'Ticket Received', description: 'Customer submits support request' },
  { number: 2, title: 'AI Analysis', description: 'Sentiment & priority detected' },
  { number: 3, title: 'Smart Routing', description: 'Assigned to best agent' },
  { number: 4, title: 'Resolution', description: 'Issue resolved efficiently' }
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient" />
          <div className="hero-grid" />
          <div className="hero-glow" />
        </div>
        
        <nav className="hero-nav">
          <div className="nav-logo">
            <Sparkles className="logo-icon" />
            <span>EmoSupport AI</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>
              Get Started <ArrowRight size={18} />
            </button>
          </div>
        </nav>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">
              <Sparkles size={14} />
              AI-Powered Support
            </span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transform Your
            <span className="gradient-text"> Customer Support</span>
            <br />with AI Intelligence
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            EmoSupport AI uses advanced machine learning to analyze customer emotions, 
            predict resolution times, and automatically prioritize support tickets. 
            Deliver exceptional support experiences at scale.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="btn-primary large" onClick={() => navigate('/dashboard')}>
              Launch Dashboard <ArrowRight size={20} />
            </button>
            <button className="btn-secondary large">
              Watch Demo
            </button>
          </motion.div>

          <motion.div
            className="floating-tickets"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.div
              className="ticket-card"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="ticket-header">
                <span className="priority high">High</span>
                <Clock size={14} />
              </div>
              <p>Login issues on mobile</p>
            </motion.div>

            <motion.div
              className="ticket-card"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <div className="ticket-header">
                <span className="priority medium">Medium</span>
                <Clock size={14} />
              </div>
              <p>Data export not working</p>
            </motion.div>

            <motion.div
              className="ticket-card"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="ticket-header">
                <span className="priority low">Low</span>
                <Clock size={14} />
              </div>
              <p>Feature request: Dark mode</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Powerful Features for Modern Support</h2>
            <p>Everything you need to deliver exceptional customer experiences</p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ '--glow-color': feature.glow } as React.CSSProperties}
              >
                <div className="feature-icon" style={{ background: `linear-gradient(135deg, ${feature.glow}20, ${feature.glow}10)` }}>
                  <feature.icon size={24} style={{ color: feature.glow }} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="section-container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>How EmoSupport AI Works</h2>
            <p>Automated ticket processing with intelligent routing</p>
          </motion.div>

          <div className="steps-flow">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="step"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="step-connector">
                  {index > 0 && <div className="connector-line" />}
                  <div className="step-number">{step.number}</div>
                </div>
                <div className="step-content">
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
                {index < steps.length - 1 && <ArrowRight className="step-arrow" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="section-container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Transform Your Support?</h2>
            <p>Join thousands of teams delivering exceptional customer experiences</p>
            <div className="cta-features">
              <span><CheckCircle size={16} /> Free 14-day trial</span>
              <span><CheckCircle size={16} /> No credit card required</span>
              <span><CheckCircle size={16} /> Cancel anytime</span>
            </div>
            <button className="btn-primary large" onClick={() => navigate('/dashboard')}>
              Start Free Trial <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-logo">
              <Sparkles className="logo-icon" />
              <span>EmoSupport AI</span>
            </div>
            <p>© 2024 EmoSupport AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
