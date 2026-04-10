const BASE_URL = "http://localhost:3001/employees";

export async function getEmployees() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function addEmployee(employee) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return res.json();
}

export async function updateEmployee(employee) {
  const res = await fetch(`${BASE_URL}/${employee.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  return res.json();
}

export async function deleteEmployee(id) {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
}