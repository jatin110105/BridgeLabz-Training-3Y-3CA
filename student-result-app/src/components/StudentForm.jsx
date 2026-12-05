import React, { useState } from "react";

// Same form is used for both Add and Edit.
// If "studentToEdit" is passed in, the fields are pre-filled.
function StudentForm({ studentToEdit, onSubmit, onCancel }) {
  const isEditMode = Boolean(studentToEdit);

  const [name, setName] = useState(isEditMode ? studentToEdit.name : "");
  const [section, setSection] = useState(isEditMode ? studentToEdit.section : "");
  const [marks, setMarks] = useState(isEditMode ? studentToEdit.marks : "");
  const [grade, setGrade] = useState(isEditMode ? studentToEdit.grade : "");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !section || marks === "" || !grade) {
      alert("Please fill in all fields.");
      return;
    }

    const studentData = {
      name,
      section,
      marks: Number(marks),
      grade,
    };

    // In edit mode, keep the same id.
    if (isEditMode) {
      onSubmit(studentToEdit.id, studentData);
    } else {
      onSubmit(studentData);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEditMode ? "Edit Student" : "Add Student"}</h2>

      <div className="form-group">
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter student name"
        />
      </div>

      <div className="form-group">
        <label>Section</label>
        <input
          type="text"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          placeholder="e.g. 2CB"
        />
      </div>

      <div className="form-group">
        <label>Marks</label>
        <input
          type="number"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          placeholder="Enter marks"
        />
      </div>

      <div className="form-group">
        <label>Grade</label>
        <input
          type="text"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          placeholder="e.g. A, B, A+"
        />
      </div>

      <div className="toolbar">
        <button type="submit" className="success">
          {isEditMode ? "Save Changes" : "Add Student"}
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
