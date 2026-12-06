
import { useState } from "react";
import "./App.css";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert("Unable to load students!");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (student) => {
    try {
      await addStudent(student);
      alert("Student added successfully!");
      setMode("list");
    } catch (error) {
      alert("Unable to add student!");
    }
  };

  const handleUpdate = async (student) => {
    try {
      await updateStudent(selectedStudent.id, student);
      alert("Student updated successfully!");
      setMode("list");
      setSelectedStudent(null);
    } catch (error) {
      alert("Unable to update student!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await deleteStudent(id);
        alert("Student deleted successfully!");
      } catch (error) {
        alert("Unable to delete student!");
      }
    }
  };

  if (mode === "form") {
    return (
      <StudentForm
        student={selectedStudent}
        onSubmit={selectedStudent ? handleUpdate : handleAdd}
        onCancel={() => {
          setMode("list");
          setSelectedStudent(null);
        }}
      />
    );
  }

  if (mode === "details") {
    return (
      <StudentDetails
        student={selectedStudent}
        onBack={() => setMode("list")}
      />
    );
  }

  return (
    <div className="App">
      <h1>Student Result Management System</h1>

      {loading && <h3>Loading students...</h3>}

      <StudentList
        students={students}
        onLoad={loadStudents}
        onAdd={() => {
          setSelectedStudent(null);
          setMode("form");
        }}
        onEdit={(student) => {
          setSelectedStudent(student);
          setMode("form");
        }}
        onDelete={handleDelete}
        onView={(student) => {
          setSelectedStudent(student);
          setMode("details");
        }}
      />
    </div>
  );
}

export default App;