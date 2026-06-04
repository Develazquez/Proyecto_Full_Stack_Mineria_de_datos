import React, { useState } from 'react';
import OLAPDashboard from './components/OLAPDashboard';
import PredictionForm from './components/PredictionForm';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">🎮 Steam Games Full Stack</h1>
        <nav className="nav-tabs">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`nav-btn ${activeTab === 'dashboard' ? 'active-dashboard' : ''}`}
          >
            Dashboard OLAP
          </button>
          <button 
            onClick={() => setActiveTab('predict')}
            className={`nav-btn ${activeTab === 'predict' ? 'active-predict' : ''}`}
          >
            ML Predictions
          </button>
        </nav>
      </header>
      
      <main>
        {activeTab === 'dashboard' ? <OLAPDashboard /> : <PredictionForm />}
      </main>
    </div>
  );
}

export default App;
