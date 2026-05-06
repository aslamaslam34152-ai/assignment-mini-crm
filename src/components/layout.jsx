// components/Layout.jsx
import Slidebar from "./slidebar";
import Topbar from "./topbar";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Slidebar />
      <div className="main-section">
        <Topbar />
        <div className="content">{children}</div>

      </div>
    </div>
  );
};

export default Layout;