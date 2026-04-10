import React from 'react'
import EmployeeRow from "./EmployeeRow"

function EmployeeList({employees, onEdit, onDelete}) {
  return (
    <table className='w-full border border-zinc-700'>
        <thead className='bg-zinc-800'>
            <tr>
                <th className='p-2 text-left'>Name</th>
                <th className='p-2 text-left'>Role</th>
                <th className='p-2 text-left'>Action</th>
            </tr>
        </thead>

    <tbody>
        {employees.map(
            (a=> (
                <EmployeeRow key={a.id} employee ={a} onEdit = {onEdit} onDelete = {onDelete}/>
            ))
        )}
    </tbody>
    </table>
  )
}

export default EmployeeList;