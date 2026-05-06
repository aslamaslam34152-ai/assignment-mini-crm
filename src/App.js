import logo from './logo.svg';
import './App.css';
import Login from './login';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Dashboard from "./pages/dashboard";
import Leads from "./pages/leads";
import Companies from "./pages/companies";
import Tasks from "./pages/tasks";

import CompanyDetails from "./pages/CompanyDetails";


function App() {
  return (
    <div className="App">
   <Login/>
    <BrowserRouter>
      <Layout>
        <Routes>

          <Route path="/company/:id" element={<CompanyDetails />} />

          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/tasks" element={<Tasks />} />
        </Routes>
      </Layout>
    </BrowserRouter>
    </div>
  );
}

export default App;


//echo "# assignment-mini-crm" >> README.md
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/aslamaslam34152-ai/assignment-mini-crm.git
// git push -u origin main//