import React from 'react';

const TaskCard = ({ task, onTaskClick }) => {
  if (!task) return <div className="hustle-card">Loading Mission...</div>;

  return (
    <div className="hustle-card ">
      <div className="hustle-card-inner">
        <div className="hustle-thumb-container">
          <img 
            src={task.thumbnail || "/Futuristic%20HustleLink%20logo%20design.png"} 
            alt="Task" 
            className="hustle-video-img"
            
          />
          <span className="badge">{task.niche || "GENERAL"}</span>
        </div>

        <div className="hustle-card-body">
          <h3 className="task-title">{task.title}</h3>
          <p className="channel-name">{task.channelName}</p>
          
          <div className="hustle-card-footer">
            <div className="payout-box">
              <span className="label">BOUNTY</span>&nbsp;
              <span className="amount">Ksh {task.payout}</span>
            </div>
            <button className="hustle-btn" onClick={() => onTaskClick(task)}>
              INITIATE
            </button>
          </div>
        </div>
        <div className="hustle-scan-effect"></div>
      </div>
    </div>
  );
};

export default TaskCard;