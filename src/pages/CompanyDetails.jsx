import React from "react";
import { useParams } from "react-router-dom";
import "./CompanyDetails"

const CompanyDetails = () => {
  const { id } = useParams();

  const companies = [
    { id: 1, name: "ABC Corp", industry: "IT", location: "Chennai" },
    { id: 2, name: "XYZ Ltd", industry: "Finance", location: "Mumbai" },
  ];

  const leads = [
    { id: 1, name: "Ravi", companyId: 1 },
    { id: 2, name: "Arun", companyId: 1 },
    { id: 3, name: "John", companyId: 2 },
  ];

  const company = companies.find((c) => c.id === parseInt(id));
  const companyLeads = leads.filter((l) => l.companyId === parseInt(id));

  if (!company) return <h3>Company not found</h3>;

  return (
   <div className="company-container">

    <div className="company-card">
      <h2 className="company-title">Company Details</h2>

      <div className="company-info">
        <p><b>Name:</b> {company.name}</p>
        <p><b>Industry:</b> {company.industry}</p>
        <p><b>Location:</b> {company.location}</p>
      </div>
    </div>

    <div className="leads-section">
      <h3 className="leads-title">Associated Leads</h3>

      <ul className="leads-list">
        {companyLeads.map((lead) => (
          <li key={lead.id}>{lead.name}</li>
        ))}
      </ul>
    </div>

  </div>)
};

export default CompanyDetails;