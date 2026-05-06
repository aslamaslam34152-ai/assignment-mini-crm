import React, { useEffect, useState } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState({
    totalLeads: 120,
    qualifiedLeads: 45,
    tasksToday: 8,
    completedTasks: 30,
  });

  // Simulated API call
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Replace this with real API
//         const response = await new Promise((resolve) =>
//           setTimeout(() => {
//             resolve({
//               totalLeads: 120,
//               qualifiedLeads: 45,
//               tasksToday: 8,
//               completedTasks: 30,
//             });
//           }, 1000)
//         );

//         setData(response);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>

      <div className="card-row">
        <div className="card">
          <p>Total Leads</p>
          <h3>{data.totalLeads}</h3>
        </div>

        <div className="card">
          <p>Qualified Leads</p>
          <h3>{data.qualifiedLeads}</h3>
        </div>
      </div>

      <div className="card-row">
        <div className="card">
          <p>Tasks Due Today</p>
          <h3>{data.tasksToday}</h3>
        </div>

        <div className="card">
          <p>Completed Tasks</p>
          <h3>{data.completedTasks}</h3>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;