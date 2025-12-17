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
