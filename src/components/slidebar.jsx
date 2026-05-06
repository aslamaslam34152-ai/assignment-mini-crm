// components/Sidebar.jsx
import { Link } from "react-router-dom";

const Slidebar = () => {
  return (
    <div className="sidebar">
      <h2>CRM</h2>
      <ul>
          
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/leads">Leads</Link></li>
        <li><Link to="/companies">Companies</Link></li>
        <li><Link to="/tasks">Tasks</Link></li>
      </ul>
    </div>
  );
};

export default Slidebar;