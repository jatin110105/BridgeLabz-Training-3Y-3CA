import React from "react";

// Simple read-only view of one student.
function StudentDetails({ student, onBack }) {
  if (!student) {
    return (
      <div className="empty-state">
        No student selected.
        <div className="toolbar">
          <button className="secondary" onClick={onBack}>
            Back to List
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="details-card">
      <h2>Student Details</h2>
      <p>
        <strong>Name:</strong> {student.name}
      </p>
      <p>
        <strong>Section:</strong> {student.section}
      </p>
      <p>
        <strong>Marks:</strong> {student.marks}
      </p>
      <p>
        <strong>Grade:</strong> {student.grade}
      </p>

      <div className="toolbar">
        <button className="secondary" onClick={onBack}>
          Back to List
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;
