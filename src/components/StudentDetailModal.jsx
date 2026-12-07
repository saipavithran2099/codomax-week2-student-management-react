import React from "react";

/**
 * Modal displaying complete details for a selected student.
 */
export default function StudentDetailModal({ student, onClose, onEdit }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <span className="eyebrow">{student.rollNumber}</span>
            <h2 id="detailTitle">{student.fullName}</h2>
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <dl className="detail-grid">
          <div>
            <dt>Email</dt>
            <dd>{student.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{student.phone}</dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{student.department}</dd>
          </div>
          <div>
            <dt>Semester</dt>
            <dd>Semester {student.semester}</dd>
          </div>
          <div>
            <dt>CGPA</dt>
            <dd>{Number(student.cgpa).toFixed(2)} / 10.00</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{student.status}</dd>
          </div>
        </dl>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onEdit(student);
              onClose();
            }}
          >
            Edit Student
          </button>
        </div>
      </div>
    </div>
  );
}
