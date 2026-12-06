
const API_URL = "http://localhost:3000/students";

// GET - Load all students
export const getStudents = async () => {
  const response = await fetch(API_URL);
  return await response.json();
};

// POST - Add student
export const addStudent = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });
  return await response.json();
};

// PUT - Update student
export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });
  return await response.json();
};

// DELETE - Delete student
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return response;
};