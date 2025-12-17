# Student Record Management System (React)

## Aim
To design and develop a Student Record Management System using React functional components and hooks that allows users to add, edit, view, and delete student records.

## Software / Tools Used
- React JS
- Vite
- JavaScript (ES6)
- HTML
- CSS
- Visual Studio Code

## Procedure
1. Create a new React project using Vite.
2. Create reusable components such as StudentForm, StudentTable, and StudentRow.
3. Use the useState hook to manage student data.
4. Implement controlled components for form inputs.
5. Use props to pass data between parent and child components.
6. Handle events such as submit, edit, and delete.
7. Display student details in a table format.
8. Apply CSS to center the student record management section.
9. Run the application using the development server.

## Program

### App.jsx
```jsx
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
```

### StudentForm.jsx
```jsx
import { useState, useEffect } from "react";

function StudentForm({ onSubmit, editData }) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editData) {
      setName(editData.name);
      setRoll(editData.roll);
      setCourse(editData.course);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, roll, course });
    setName("");
    setRoll("");
    setCourse("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <button type="submit">
        {editData ? "Update" : "Submit"}
      </button>
    </form>
  );
}

export default StudentForm;
```

### StudentRow.jsx
```jsx
function StudentRow({ student, index, onDelete, onEdit }) {
  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.roll}</td>
      <td>{student.course}</td>
      <td>
        <button onClick={() => onEdit(index)}>Edit</button>
        <button onClick={() => onDelete(index)}>Delete</button>
      </td>
    </tr>
  );
}

export default StudentRow;
```

### StudentTable.jsx
```jsx
import StudentRow from "./StudentRow";

function StudentTable({ students, onDelete, onEdit }) {
  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Roll</th>
          <th>Course</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <StudentRow
            key={index}
            student={student}
            index={index}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;
```

### Output
<img width="1919" height="1015" alt="image" src="https://github.com/user-attachments/assets/5bebd66a-4fd8-4dfd-8d60-fdffe12212ee" />


### Result
Thus, a Student Record Management System was successfully developed using React.
