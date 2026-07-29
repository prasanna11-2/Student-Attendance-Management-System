import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Teachers() {

  const [teachers, setTeachers] = useState([
    { id: 1, name: "Ramesh", subject: "Mathematics" },
    { id: 2, name: "Suresh", subject: "Physics" }
  ]);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");

  const addTeacher = () => {

    if (name === "" || subject === "") {
      alert("Please fill all fields");
      return;
    }

    setTeachers([
      ...teachers,
      {
        id: teachers.length + 1,
        name,
        subject
      }
    ]);

    setName("");
    setSubject("");

  };

  const deleteTeacher = (id) => {
    setTeachers(
      teachers.filter((teacher) => teacher.id !== id)
    );
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Teacher Management
          </h2>

          <div className="card shadow p-3 mb-4">

            <input
              className="form-control mb-2"
              placeholder="Teacher Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="form-control mb-3"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={addTeacher}
            >
              Add Teacher
            </button>

          </div>

          <table className="table table-bordered shadow">

            <thead className="table-primary">

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Subject</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {teachers.map((teacher) => (

                <tr key={teacher.id}>

                  <td>{teacher.id}</td>

                  <td>{teacher.name}</td>

                  <td>{teacher.subject}</td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteTeacher(teacher.id)}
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

export default Teachers;