import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function Students() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);


  // Fetch Students
  useEffect(() => {
    fetchStudents();
  }, []);


  const fetchStudents = async () => {
    try {

      const response = await api.get("/students");

      setStudents(response.data);

    } catch (error) {

      console.error(error);

    }
  };



  // Add / Update Student
  const addStudent = async () => {

    if (
      name === "" ||
      roll === "" ||
      department === "" ||
      email === ""
    ) {

      alert("Please fill all fields");
      return;

    }


    try {


      if (isEditing) {


        await api.put(`/students/${editingId}`, {

          name,
          rollNumber: roll,
          department,
          email

        });


        alert("Student Updated Successfully");


      } else {



        await api.post("/students", {

          name,
          rollNumber: roll,
          department,
          email

        });


        alert("Student Added Successfully");


      }



      fetchStudents();


      setName("");
      setRoll("");
      setDepartment("");
      setEmail("");

      setEditingId(null);
      setIsEditing(false);



    } catch (error) {


      console.error(error);

      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );


    }

  };




  // Edit Student
  const editStudent = (student) => {

    setEditingId(student._id);

    setName(student.name);
    setRoll(student.rollNumber);
    setDepartment(student.department);
    setEmail(student.email);

    setIsEditing(true);

  };





  // Delete Student
  const deleteStudent = async (_id) => {


    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );


    if (!confirmDelete) return;



    try {


      await api.delete(`/students/${_id}`);


      alert("Student Deleted Successfully");


      fetchStudents();



    } catch (error) {


      console.error(error);

      alert("Failed to delete student");


    }


  };





  return (

    <>


      <Navbar />


      <div className="d-flex">


        <Sidebar />



        <div className="container mt-4">


          <h2 className="mb-4">
            Student Management
          </h2>





          <div className="card p-3 shadow mb-4">


            <h4>

              {isEditing 
                ? "Edit Student" 
                : "Add Student"
              }

            </h4>




            <input

              className="form-control mb-2"

              placeholder="Student Name"

              value={name}

              onChange={(e)=>setName(e.target.value)}

            />




            <input

              className="form-control mb-2"

              placeholder="Roll Number"

              value={roll}

              onChange={(e)=>setRoll(e.target.value)}

            />




            <input

              className="form-control mb-2"

              placeholder="Department"

              value={department}

              onChange={(e)=>setDepartment(e.target.value)}

            />




            <input

              className="form-control mb-3"

              placeholder="Email"

              type="email"

              value={email}

              onChange={(e)=>setEmail(e.target.value)}

            />





            <button

              className="btn btn-success"

              onClick={addStudent}

            >

              {isEditing
                ? "Update Student"
                : "Add Student"
              }


            </button>




          </div>







          <table className="table table-bordered shadow">


            <thead className="table-primary">


              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Roll No</th>

                <th>Department</th>

                <th>Email</th>

                <th>Action</th>


              </tr>


            </thead>






            <tbody>



              {students.map((student)=>(



                <tr key={student._id}>


                  <td>
                    {student._id}
                  </td>


                  <td>
                    {student.name}
                  </td>


                  <td>
                    {student.rollNumber}
                  </td>


                  <td>
                    {student.department}
                  </td>


                  <td>
                    {student.email}
                  </td>




                  <td>


                    {/* View Button */}

                    <Link

                      to={`/student-profile/${student._id}`}

                      className="btn btn-primary btn-sm me-2"

                    >

                      View

                    </Link>





                    {/* Edit Button */}

                    <button

                      className="btn btn-warning btn-sm me-2"

                      onClick={()=>editStudent(student)}

                    >

                      Edit

                    </button>





                    {/* Delete Button */}

                    <button

                      className="btn btn-danger btn-sm"

                      onClick={()=>deleteStudent(student._id)}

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