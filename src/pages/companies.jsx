import React from "react";
import { useNavigate } from "react-router-dom";
import "./companies.css"

const Companies = () => {
  const navigate = useNavigate();

  const companies = [
    { id: 1, name: "ABC Corp", industry: "IT", location: "Chennai" },
    { id: 2, name: "XYZ Ltd", industry: "Finance", location: "Mumbai" },
  ];

  // return (

  //   <div style={{ padding: "50px" }}>
  //     <h2>Companies</h2>

  //     <table border="1" width="100%" cellPadding="10">
  //       <thead>
  //         <tr>
  //           <th>Company Name</th>
  //           <th>Industry</th>
  //           <th>Location</th>
  //         </tr>
  //       </thead>

  //       <tbody>
  //         {companies.map((company) => (
  //           <tr
  //             key={company.id}
  //             style={{ cursor: "pointer" }}
  //             onClick={() => navigate(`/company/${company.id}`)}
  //           >
  //             <td>{company.name}</td>
  //             <td>{company.industry}</td>
  //             <td>{company.location}</td>
  //           </tr>
  //         ))}
  //       </tbody>
  //     </table>
  //   </div>
  // );

  return (
  <div className="companies-container">
    <h2 className="companies-title">Companies</h2>

    <table className="companies-table">
      <thead>
        <tr>
          <th>Company Name</th>
          <th>Industry</th>
          <th>Location</th>
        </tr>
      </thead>

      <tbody>
        {companies.map((company) => (
          <tr
            key={company.id}
            onClick={() => navigate(`/company/${company.id}`)}
          >
            <td>{company.name}</td>
            <td>{company.industry}</td>
            <td>{company.location}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
};

export default Companies;