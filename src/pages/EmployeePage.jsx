import { useState, useEffect } from "react";
import EmployeeList from "../components/EmployeeList";
import EmployeeForm from "../components/EmployeeForm";

import {
  getEmployees,
  addEmployee as apiAdd,
  updateEmployee as apiUpdate,
  deleteEmployee as apiDelete,
} from "../services/EmployeeService";

function EmployeePage() {
    const [employees, setEmployees] = useState([]);
  //   const [employees, setEmployees] = useState([
  //     { id: 1, name: "Pratik", role: "Developer" },
  //     { id: 2, name: "Amit", role: "QA Engineer" },
  //     { id: 3, name: "Neha", role: "Product Owner" },
  //   ]);
  useEffect(() => {
    getEmployees().then((data) => setEmployees(data));
  }, []);

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const addEmployee = async (newEmployee) => {
    const saved = await apiAdd(newEmployee);
    setEmployees((prev) => [...prev, saved]);
  };

  const deleteEmployee = async (id) => {
    await apiDelete(id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  };

  const startEdit = (employee) => {
    setSelectedEmployee(employee);
    setIsEditing(true);
  };

  const updateEmployee = async (emp) => {
    const updated = await apiUpdate(emp);
    setEmployees((prev) =>
      prev.map((e) => (e.id === updated.id ? updated : e)),
    );
    setIsEditing(false);
    setSelectedEmployee(null);
  };

  return (
    <div className="text-white p-4 border border-red-500">
      <h1 className="text-2xl font-bold mb-4">Employee Page</h1>

      <EmployeeForm
        onAddEmployee={addEmployee}
        onUpdateEmployee={updateEmployee}
        isEditing={isEditing}
        selectedEmployee={selectedEmployee}
      />

      <div className="border-t border-red-500 my-4"></div>

      <EmployeeList
        employees={employees}
        onEdit={startEdit}
        onDelete={deleteEmployee}
      />
    </div>
  );
}

export default EmployeePage;
