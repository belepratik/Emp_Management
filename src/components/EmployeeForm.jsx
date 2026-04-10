import { useEffect, useState } from "react";

function EmployeeForm({
  onAddEmployee,
  onUpdateEmployee,
  isEditing,
  selectedEmployee,
}) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    if (isEditing && selectedEmployee) {
      setName(selectedEmployee.name);
      setRole(selectedEmployee.role);
    }
  }, [isEditing, selectedEmployee]);

  const handleChange = (e) => {
    setName(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role) return;

    if (isEditing) {
      onUpdateEmployee({
        id: selectedEmployee.id,
        name,
        role,
      });
    } else {
      onAddEmployee({
        id: Date.now(), // ✅ call it
        name,
        role,
      });
    }

    // Clear fields after add OR update
    setName("");
    setRole("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 border border-zinc-700">
      <h2 className="text-lg font-semibold mb-3">
        {isEditing ? "Edit Employee" : "Add Employee"}
      </h2>

      <div className="flex gap-4 mb-3">
        <input
          className="p-2 bg-zinc-800 border border-zinc-600 text-white"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="p-2 bg-zinc-800 border border-zinc-600 text-white"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button
          className={`px-4 py-2 rounded ${
            isEditing ? "bg-yellow-600" : "bg-green-600"
          }`}
          type="submit"
        >
          {isEditing ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;