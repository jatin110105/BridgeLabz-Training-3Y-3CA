import React from "react";

// Shows all students in a table, plus the top-level action buttons.
// All data fetching is triggered manually via button clicks (no useEffect).
function StudentList({
  students,
  onLoadStudents,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewClick,
}) {
  return (
    <div>
      <div className="toolbar">
        <button onClick={onLoadStudents}>Load Students</button>
        <button className="success" onClick={onAddClick}>
          Add Student
        </button>
      </div>

      {students.length === 0 ? (
        <p className="empty-state">
          No students loaded yet. Click "Load Students" to fetch data.
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>{student.grade}</td>
                <td className="actions-cell">
                  <button onClick={() => onViewClick(student)}>View</button>
                  <button onClick={() => onEditClick(student)}>Edit</button>
                  <button className="danger" onClick={() => onDeleteClick(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
