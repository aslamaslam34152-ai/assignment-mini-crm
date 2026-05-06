import React, { useState } from "react";
import "./leads.css";

const initialLeads = [
  { id: 1, name: "Ravi", email: "r@mail.com", status: "New", assignedTo: "John", deleted: false },
  { id: 2, name: "Arun", email: "arun@mail.com", status: "Contacted", assignedTo: "Sam", deleted: false },
  { id: 3, name: "Priya", email: "priya@mail.com", status: "Qualified", assignedTo: "John", deleted: false },
];

const Leads = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 2;

  // Filter (Search + Status + Soft Delete)
  const filteredLeads = leads.filter(
    (lead) =>
      !lead.deleted &&
      lead.name.toLowerCase().includes(search.toLowerCase()) &&
      (statusFilter ? lead.status === statusFilter : true)
  );

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentLeads = filteredLeads.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  // Delete (Soft delete)
  const handleDelete = (id) => {
    setLeads(leads.map(l => l.id === id ? { ...l, deleted: true } : l));
  };

  const handleEdit = (id) => {
    alert("Edit Lead ID: " + id);
  };

  const handleAddLead = () => {
    const newLead = {
      id: Date.now(),
      name: "New Lead",
      email: "new@mail.com",
      status: "New",
      assignedTo: "Admin",
      deleted: false,
    };
    setLeads([newLead, ...leads]);
  };

  return (
    <div className="container">
      <h2>Leads</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
        </select>

        <button onClick={handleAddLead}>+ Add Lead</button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentLeads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.status}</td>
              <td>{lead.assignedTo}</td>
              <td>
                <button onClick={() => handleEdit(lead.id)}>Edit</button>
                <button onClick={() => handleDelete(lead.id)}>Delete</button>
              </td>
            </tr>
          ))}

          {currentLeads.length === 0 && (
            <tr>
              <td colSpan="5">No Leads Found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
          &lt;
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button key={i} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          &gt;
        </button>
      </div>
    </div>
  );
};

export default Leads;