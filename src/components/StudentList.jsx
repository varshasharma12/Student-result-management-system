
import { useState } from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsPerPage = 5;

  // Search students by name
  const filteredStudents = students
    .filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.marks - b.marks;
      if (sortOrder === "high") return b.marks - a.marks;
      return 0;
    });

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = filteredStudents.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  return (
    <div>
      <button onClick={onLoad}>Load Students</button>
      <button onClick={onAdd}>Add Student</button>

      <br /><br />

      <input
        type="text"
        placeholder="Search student by name"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      <select
        value={sortOrder}
        onChange={(e) => {
          setSortOrder(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="none">Sort by Marks</option>
        <option value="low">Marks: Low to High</option>
        <option value="high">Marks: High to Low</option>
      </select>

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
          {currentStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.section}</td>
              <td>{student.marks}</td>
              <td>{student.grade}</td>
              <td>
                <button onClick={() => onView(student)}>View</button>
                <button onClick={() => onEdit(student)}>Edit</button>
                <button onClick={() => onDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}

          {filteredStudents.length === 0 && (
            <tr>
              <td colSpan="5">No students found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {Math.max(totalPages, 1)}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage >= totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default StudentList;