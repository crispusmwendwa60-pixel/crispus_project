import React, { useState } from 'react';
import TaskCard from './TaskCard'; // Import your template

const TasksFiles = () => {
  // This is your data source
  const [tasks] = useState([
    { id: 1, title: "Testing Engine", payout: 15, niche: "TECH", channelName: "WorkEngine" },
    { id: 2, title: "Data Stream", payout: 20, niche: "DATA", channelName: "Cyber Ops" },
    { id: 3, title: "Social Growth", payout: 10, niche: "SOCIAL", channelName: "HustleLink" }
  ]);

  const handleTaskClick = (task) => {
    alert(`Initializing Mission: ${task.title}`);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-primary fw-bold mb-4">AVAILABLE MISSIONS</h2>
      <div className="row">
        {/* THIS IS THE AUTO-CREATOR LOOP */}
        {tasks.map((item) => (
          <div className="col-md-4 mb-4" key={item.id}>
            <TaskCard 
              task={item} 
              onTaskClick={handleTaskClick} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksFiles;