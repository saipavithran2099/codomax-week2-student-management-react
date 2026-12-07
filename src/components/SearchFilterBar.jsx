import React from "react";
import { DEPARTMENTS } from "../data/initialStudents";

/**
 * Search input, department filter, and sorting controls passed via props.
 */
export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="search-bar-card">
      <div className="search-input-wrap">
        <input
          type="search"
          aria-label="Search students by name, roll number, or email"
          placeholder="Search by name, roll no., email, or department..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <select
          aria-label="Filter by department"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort students"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="name">Name (A–Z)</option>
          <option value="cgpa">Highest CGPA</option>
          <option value="roll">Roll Number</option>
        </select>

        <span className="result-count">{resultCount} shown</span>
      </div>
    </div>
  );
}
