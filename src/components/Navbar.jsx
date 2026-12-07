import React from "react";

/**
 * Top navigation header receiving total student count and sample reset handler via props.
 */
export default function Navbar({ totalStudents, onResetSample }) {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <div className="brand-block">
          <div className="brand-badge">SM</div>
          <div>
            <h1>Student Management System</h1>
            <p className="brand-subtitle">
              React.js Registration &amp; Directory • Codomax Week 2
            </p>
          </div>
        </div>

        <div className="header-actions">
          <span className="count-pill">
            <strong>{totalStudents}</strong> Enrolled
          </span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onResetSample}
            title="Restore default sample records"
          >
            Reset Sample Data
          </button>
        </div>
      </div>
    </header>
  );
}
