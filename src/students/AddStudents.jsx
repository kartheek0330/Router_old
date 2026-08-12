import React, { useId, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

function AddStudent() {
  const { students, setStudents } = useOutletContext();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const courseId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name,
      email,
      phone,
      course,
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");

    alert("Student Added Successfully");
    navigate("/students/all");
  };

  return (
    <div className="student-form-container">
      <div className="student-form-card">
        <h2>Student Registration</h2>

        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-group">
            <label htmlFor={nameId}>Student Name</label>
            <input
              id={nameId}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter student name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={emailId}>Email</label>
            <input
              id={emailId}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={phoneId}>Phone Number</label>
            <input
              id={phoneId}
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor={courseId}>Course</label>
            <input
              id={courseId}
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Enter course name"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;