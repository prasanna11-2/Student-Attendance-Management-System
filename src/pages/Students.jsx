import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", roll: "101", department: "CSE" },
    { id: 2, name: "Anitha", roll: "102", department: "ECE" }
  ]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");

  const addStudent = () => {
    if (name === "" || roll === "" || department === "") {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: students.length + 1,
      name,
      roll,
      department,
    };

    setStudents([...students, newStudent]);

    setName("");
    setRoll("");
    setDepartment("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Student Management</h2>

          <div className="card p-3 shadow mb-4">

            <h4>Add Student</h4>

            <input
              className="form-control mb-2"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-control mb-2"
              placeholder="Roll Number"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={addStudent}
            >
              Add Student
            </button>

          </div>

          <table className="table table-bordered shadow">

            <thead className="table-primary">

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Roll No</th>
                <th>Department</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>

                  <td>{student.name}</td>

                  <td>{student.roll}</td>

                  <td>{student.department}</td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </div>
    </>
  );
}

export default Students;