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
