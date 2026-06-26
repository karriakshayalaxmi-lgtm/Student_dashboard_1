import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    roll: "",
    name: "",
    marks: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.roll.trim() === "" ||
      formData.name.trim() === "" ||
      formData.marks.trim() === ""
    ) {
      setError("Please fill all fields.");
      return;
    }

    setStudents([...students, formData]);

    setFormData({
      roll: "",
      name: "",
      marks: "",
    });

    setError("");
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="roll"
          placeholder="Roll Number"
          value={formData.roll}
          onChange={handleChange}
        />

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="marks"
          placeholder="Marks"
          value={formData.marks}
          onChange={handleChange}
        />

        <button type="submit">Add Student</button>
      </form>

      {error && <p className="error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student, index) => (
              <tr key={index}>
                <td>{student.roll}</td>
                <td>{student.name}</td>
                <td>{student.marks}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="empty">
                No student records available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.roll || !formData.name || !formData.marks) {
    setError("Please fill all fields.");
    return;
  }

  setStudents([...students, formData]); // Adds a new student

  setFormData({
    roll: "",
    name: "",
    marks: "",
  });

  setError("");
};


export default App;