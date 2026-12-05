// All communication with JSON Server lives here.
// JSON Server must be running (npm run server) at this URL.
const BASE_URL = "http://localhost:5000/students";

// GET all students
export async function fetchStudents() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error("Failed to load students");
  }
  return response.json();
}

// POST a new student
export async function createStudent(student) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error("Failed to add student");
  }
  return response.json();
}

// PUT (update) an existing student
export async function updateStudent(id, student) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error("Failed to update student");
  }
  return response.json();
}

// DELETE a student
export async function deleteStudent(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete student");
  }
  return true;
}
