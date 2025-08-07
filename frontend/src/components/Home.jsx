import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Our Full Stack Application
          </h1>
          <p className="hero-subtitle">
            A modern React.js application with Express.js backend, featuring authentication, 
            user management, and a beautiful UI.
          </p>
          <div className="hero-buttons">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Authentication</h3>
            <p>Secure user registration and login with JWT tokens</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Post Management</h3>
            <p>Create, read, update, and delete posts with like functionality</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>User Profiles</h3>
            <p>Manage your profile and view other users</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Dashboard</h3>
            <p>View statistics and manage your content</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Modern UI</h3>
            <p>Beautiful and responsive design with smooth animations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Performance</h3>
            <p>Built with Vite for lightning-fast development and production</p>
          </div>
        </div>
      </div>

      <div className="tech-section">
        <h2 className="section-title">Technology Stack</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <h4>Frontend</h4>
            <ul>
              <li>React.js</li>
              <li>React Router</li>
              <li>Axios</li>
              <li>Context API</li>
            </ul>
          </div>
          <div className="tech-item">
            <h4>Backend</h4>
            <ul>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>JWT Authentication</li>
              <li>bcryptjs</li>
            </ul>
          </div>
          <div className="tech-item">
            <h4>Development</h4>
            <ul>
              <li>Vite</li>
              <li>Nodemon</li>
              <li>ESLint</li>
              <li>Git</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 