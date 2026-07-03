import { useEffect, useState } from "react";

function StudentForm({ addStudent, editStudent, updateStudent }) {

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  // Fill the form when Edit button is clicked
  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setCourse(editStudent.course);
    } else {
      setName("");
      setCourse("");
    }
  }, [editStudent]);

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || course.trim() === "") {
      alert("Please fill all fields.");
      return;
    }

    // Update Existing Student
    if (editStudent) {
      updateStudent({
        id: editStudent.id,
        name,
        course,
      });
    }

    // Add New Student
    else {
      addStudent({
        name,
        course,
      });
    }

    // Clear Form
    setName("");
    setCourse("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button type="submit">
        {editStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;