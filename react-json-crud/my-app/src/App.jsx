import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import "./App.css";

const API_URL = "http://localhost:3000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);

  // =========================
  // GET - Fetch all students
  // =========================
  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.log("Error fetching students:", error);
    }
  }

  // =========================
  // POST - Add Student
  // =========================
  async function addStudent(student) {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      });

      fetchStudents();
    } catch (error) {
      console.log("Error adding student:", error);
    }
  }

  // =========================
  // PUT - Update Student
  // =========================
  async function updateStudent(student) {
    try {
      await fetch(`${API_URL}/${student.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      });

      setEditStudent(null);
      fetchStudents();
    } catch (error) {
      console.log("Error updating student:", error);
    }
  }

  // =========================
  // DELETE - Delete Student
  // =========================
  async function deleteStudent(id) {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      fetchStudents();
    } catch (error) {
      console.log("Error deleting student:", error);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => setEditStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;