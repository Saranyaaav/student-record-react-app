import { useState } from "react";
import "./App.css";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addStudent = (student) => {
    if (editIndex !== null) {
      const updated = [...students];
      updated[editIndex] = student;
      setStudents(updated);
      setEditIndex(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  const editStudent = (index) => {
    setEditIndex(index);
  };

  return (
  <div className="app-container">
    <div className="student-box">
      <h2>Student Record Management</h2>

      <StudentForm
        onSubmit={addStudent}
        editData={editIndex !== null ? students[editIndex] : null}
      />

      <StudentTable
        students={students}
        onDelete={deleteStudent}
        onEdit={editStudent}
      />
    </div>
  </div>
);

}

export default App;
