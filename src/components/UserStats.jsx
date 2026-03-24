import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserStats = ({ stats }) => {
  // If stats is undefined while the backend is fetching, show placeholders
  const balance = stats?.balance || "0";
  const level = stats?.level || "BRONZE";
  const completed = stats?.completed || "0";
  const progress = stats?.progress || 0; // You can pass this from backend too
//   the Intialize button function
const navigate = useNavigate();

  return (
    // Credit Available Card
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="stats-panel border-wallet">
            <div className="stats-inner">
              <p className="stats-label">CREDITS AVAILABLE</p>
              <h2 className="stats-value text-success">Ksh {balance}</h2>
              <div className="status-pulse"></div>
            </div>
          </div>
        </div>
        {/* Rank card */}
        <div className="col-md-4 mb-3">
          <div className="stats-panel border-rank">
            <div className="stats-inner">
              <p className="stats-label">OPERATIVE RANK</p>
              <h2 className="stats-value text-info">{level}</h2>
              <div className="progress-bar" style={{ height: '8px', background: '#222', borderRadius: '4px', marginTop: '10px' }}>
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${progress}%`, 
                    height: '100%', 
                    background: '#00f2fe', 
                    borderRadius: '4px',
                    transition: 'width 0.5s ease' 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
                  {/* Missions card */}
        <div className="col-md-4 mb-3">
          <div className="stats-panel border-missions">
            <div className="stats-inner">
              <p className="stats-label">MISSIONS CLEARED</p>
              <h2 className="stats-value text-white">{completed}</h2>
              <span className="mini-tag text-primary" style={{ fontSize: '12px' }}>+4 Today</span>
             
        </div>
      </div>
    </div>
    {/* Mission Command */}
     <div className="row justify-content-center mt-5">
        <div className="col-md-8 text-center">
          <div className="hustle-card p-4">
            <div className="d-flex align-items-center justify-content-between flex-wrap"></div>
            <div className="d-flex align-items-center"></div>
            <img 
              src="/Futuristic%20HustleLink%20logo%20design.png" 
              alt="Hub" 
              className="img-fluid mb-4" 
              style={{ maxHeight: '250px', borderRadius: '15px' }} 
            />
            <h2 className="text-white mb-3">MISSION COMMAND</h2>
            <p className=" mb-4">Access the high-frequency task board to begin earning credits.</p>
            <button className="hustle-btn w-100 py-3 px-5" onClick={() => navigate('/tasks')}>
              INITIALIZE MISSIONS
            </button>
          </div>
            </div>
          </div>
        </div>
      </div>
    
    
  );
};

export default UserStats;