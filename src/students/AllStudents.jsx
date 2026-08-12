import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";

function AllStudents() {
  const { students, setStudents } = useOutletContext();

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const handleEdit = (student) => {
    setEditingId(student.id);

    setEditData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
    });
  };

  const handleSave = (id) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            name: editData.name,
            email: editData.email,
            phone: editData.phone,
            course: editData.course,
          }
        : student
    );

    setStudents(updatedStudents);
    setEditingId(null);
  };

  return (
    <div className="card">
      <h2>All Students</h2>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                {editingId === student.id ? (
                  <input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        name: e.target.value,
                      })
                    }
                  />
                ) : (
                  student.name
                )}
              </td>

              <td>
                {editingId === student.id ? (
                  <input
                    value={editData.email}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        email: e.target.value,
                      })
                    }
                  />
                ) : (
                  student.email
                )}
              </td>

              <td>
                {editingId === student.id ? (
                  <input
                    value={editData.phone}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        phone: e.target.value,
                      })
                    }
                  />
                ) : (
                  student.phone
                )}
              </td>

              <td>
                {editingId === student.id ? (
                  <input
                    value={editData.course}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        course: e.target.value,
                      })
                    }
                  />
                ) : (
                  student.course
                )}
              </td>

              <td className="action-buttons">
                {editingId === student.id ? (
                  <button
                    className="save-btn"
                    onClick={() => handleSave(student.id)}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AllStudents;