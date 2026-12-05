import React, { useState } from "react";
import StudentList from "./components/StudentList.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import {
  fetchStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService.js";

function App() {
  // All main state lives here.
  const [students, setStudents] = useState([]);
  const [view, setView] = useState("list"); // "list" | "form" | "details"
  const [studentToEdit, setStudentToEdit] = useState(null); // null => Add mode
  const [selectedStudent, setSelectedStudent] = useState(null);

  // ---- Load Students (Read) ----
  async function handleLoadStudents() {
    try {
      const data = await fetchStudents();
      setStudents(data);
    } catch (err) {
      alert(err.message);
    }
  }

  // ---- Add Student (Create) ----
  async function handleAddStudent(studentData) {
    try {
      await createStudent(studentData);
      alert("Student added! Click 'Load Students' to refresh the list.");
      setView("list");
    } catch (err) {
      alert(err.message);
    }
  }

  // ---- Edit Student (Update) ----
  async function handleUpdateStudent(id, studentData) {
    try {
      await updateStudent(id, studentData);
      alert("Student updated! Click 'Load Students' to refresh the list.");
      setView("list");
      setStudentToEdit(null);
    } catch (err) {
      alert(err.message);
    }
  }

  // ---- Delete Student ----
  async function handleDeleteStudent(id) {
    const confirmed = window.confirm("Delete this student?");
    if (!confirmed) return;

    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh the list.");
    } catch (err) {
      alert(err.message);
    }
  }

  // ---- Navigation helpers ----
  function openAddForm() {
    setStudentToEdit(null);
    setView("form");
  }

  function openEditForm(student) {
    setStudentToEdit(student);
    setView("form");
  }

  function openDetails(student) {
    setSelectedStudent(student);
    setView("details");
  }

  function goToList() {
    setView("list");
  }

  // ---- Form submit router (Add vs Edit) ----
  function handleFormSubmit(idOrData, maybeData) {
    if (maybeData) {
      // Edit mode: (id, data)
      handleUpdateStudent(idOrData, maybeData);
    } else {
      // Add mode: (data)
      handleAddStudent(idOrData);
    }
  }

  return (
    <div className="app-container">
      <h1>Student Result Management System</h1>

      {view === "list" && (
        <StudentList
          students={students}
          onLoadStudents={handleLoadStudents}
          onAddClick={openAddForm}
          onEditClick={openEditForm}
          onDeleteClick={handleDeleteStudent}
          onViewClick={openDetails}
        />
      )}

      {view === "form" && (
        <StudentForm
          studentToEdit={studentToEdit}
          onSubmit={handleFormSubmit}
          onCancel={goToList}
        />
      )}

      {view === "details" && (
        <StudentDetails student={selectedStudent} onBack={goToList} />
      )}
    </div>
  );
}

export default App;
