function EmployeeRow({ employee,onEdit, onDelete }) {
  return (
    <tr className="border-t border-zinc-700">
      <td className="p-2">{employee.name}</td>
      <td className="p-2">{employee.role}</td>
      <td className="p-2">
        <button
        onClick={() => onEdit(employee)}
        className="px-3 py-1 pe-8 bg-blue-600 rounded">
          Edit
        </button>
        <span className="pe-2"></span>
        <button
        onClick={() => onDelete(employee.id)}
        className="px-3 py-1 pe-4 bg-red-600 rounded">
          Delete
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;