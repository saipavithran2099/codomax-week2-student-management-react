import React from "react";

/**
 * Delete confirmation modal receiving target student and callbacks via props.
 */
export default function ConfirmModal({ student, onConfirm, onCancel }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">
      <div className="modal-card modal-sm">
        <h2 id="confirmTitle">Delete Student Record?</h2>
        <p className="confirm-copy">
          Are you sure you want to remove <strong>{student.fullName}</strong> (
          <code>{student.rollNumber}</code>)? This action cannot be undone.
        </p>
        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onConfirm(student.id)}>
            Delete Record
          </button>
        </div>
      </div>
    </div>
  );
}
