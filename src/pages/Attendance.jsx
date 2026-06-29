import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Attendance() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", present: false },
    { id: 2, name: "Anitha", present: false },
    { id: 3, name: "Kiran", present: false },
    { id: 4, name: "Priya", present: false }
  ]);

  const toggleAttendance = (id) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, present: !student.present }
          : student
      )
    );
  };

  const saveAttendance = () => {
    alert("Attendance Saved Successfully!");
    console.log(students);
  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container mt-4">

          <h2 className="mb-4">Attendance Management</h2>

          <table className="table table-bordered shadow">

            <thead className="table-primary">

              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Present</th>
              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>

                  <td>{student.name}</td>

                  <td>

                    <input
                      type="checkbox"
                      checked={student.present}
                      onChange={() => toggleAttendance(student.id)}
                    />

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          <button
            className="btn btn-success mt-3"
            onClick={saveAttendance}
          >
            Save Attendance
          </button>

        </div>

      </div>

    </>
  );
}

export default Attendance;