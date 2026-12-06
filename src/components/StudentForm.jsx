
import { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState(student?.name || "");
  const [section, setSection] = useState(student?.section || "");
  const [marks, setMarks] = useState(student?.marks ?? "");
  const [grade, setGrade] = useState(student?.grade || "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !section.trim() || !grade.trim()) {
      setError("Please fill all fields.");
      return;
    }

    if (marks === "" || Number(marks) < 0 || Number(marks) > 100) {
      setError("Marks must be between 0 and 100.");
      return;
    }

    setError("");

    onSubmit({
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim()
    });
  };

  return (
    <div className="App">
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Enter Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          min="0"
          max="100"
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          required
        />

        <br /><br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Save Student</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default StudentForm;