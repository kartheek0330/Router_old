import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Karthik",
      email: "karthik@gmail.com",
      phone: "9876543210",
      course: "React JS",
    },
    {
      id: 2,
      name: "Ravi",
      email: "ravi@gmail.com",
      phone: "9876543211",
      course: "Java",
    },
  ]);

  return (
    <div className="page">
      <h1>Students Section</h1>

      <div className="student-nav">
        <NavLink to="all">All Students</NavLink>
        <NavLink to="add">Add Student</NavLink>
      </div>

      <Outlet context={{ students, setStudents }} />
    </div>
  );
}

export default Students;