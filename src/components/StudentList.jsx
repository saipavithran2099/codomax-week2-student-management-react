import React from "react";

/**
 * Displays filtered students in a responsive desktop table and mobile card list.
 */
export default function StudentList({ students, editingId, onView, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>No matching students found</h3>
        <p>Try adjusting your search query or register a new student using the form.</p>
      </div>
    );
  }

  return (
    <div className="student-list-wrapper">
      {/* Desktop Table */}
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Student</th>
              <th>Department</th>
              <th>Sem</th>
              <th>CGPA</th>
              <th>Status</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className={editingId === student.id ? "row-editing" : ""}
              >
                <td>
                  <span className="roll-chip">{student.rollNumber}</span>
                </td>
                <td>
                  <div className="student-cell">
                    <strong>{student.fullName}</strong>
                    <span>{student.email}</span>
                  </div>
                </td>
                <td>{student.department}</td>
                <td>Sem {student.semester}</td>
                <td>
                  <strong>{Number(student.cgpa).toFixed(2)}</strong>
                </td>
                <td>
                  <span className={`status-badge status-${student.status.toLowerCase().replace(/\s+/g, "-")}`}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="action-btn view"
                      onClick={() => onView(student)}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="action-btn edit"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="action-btn delete"
                      onClick={() => onDelete(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="mobile-cards">
        {students.map((student) => (
          <article key={student.id} className="mobile-student-card">
            <div className="mobile-card-top">
              <span className="roll-chip">{student.rollNumber}</span>
              <span className={`status-badge status-${student.status.toLowerCase().replace(/\s+/g, "-")}`}>
                {student.status}
              </span>
            </div>
            <h3>{student.fullName}</h3>
            <p className="mobile-meta">{student.email} • {student.phone}</p>
            <p className="mobile-meta">
              {student.department} • Sem {student.semester} • CGPA {Number(student.cgpa).toFixed(2)}
            </p>
            <div className="row-actions">
              <button type="button" className="action-btn view" onClick={() => onView(student)}>
                View
              </button>
              <button type="button" className="action-btn edit" onClick={() => onEdit(student)}>
                Edit
              </button>
              <button type="button" className="action-btn delete" onClick={() => onDelete(student)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
