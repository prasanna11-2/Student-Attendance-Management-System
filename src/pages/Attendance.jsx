import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";

function Attendance() {

  const [students, setStudents] = useState([]);


  // Fetch students from MongoDB
  useEffect(() => {

    fetchStudents();

  }, []);



  const fetchStudents = async () => {

    try {

      const response = await api.get("/students");


      const updatedStudents = response.data.map((student) => ({

        id: student._id,

        name: student.name,

        present: false

      }));


      setStudents(updatedStudents);


    } catch (error) {

      console.log(error);

    }

  };




  // Mark Present / Absent
  const toggleAttendance = (id) => {


    setStudents(

      students.map((student) =>

        student.id === id

        ?

        {
          ...student,
          present: !student.present
        }

        :

        student

      )

    );


  };





  // Save Attendance
  const saveAttendance = async () => {


    try {


      const attendanceData = students.map((student) => ({


        student: student.id,


        status: student.present
          ? "Present"
          : "Absent",


        date: new Date()


      }));





      const response = await api.post(

        "/attendance",

        attendanceData

      );



      console.log(response.data);



      alert("Attendance Saved Successfully!");



    }

    catch(error){


      console.log(error);


      alert("Error saving attendance");


    }


  };






  return (

    <>


      <Navbar />


      <div className="d-flex">


        <Sidebar />



        <div className="container mt-4">



          <h2 className="mb-4">

            Attendance Management

          </h2>





          <table className="table table-bordered shadow">


            <thead className="table-primary">


              <tr>


                <th>

                  Student Name

                </th>


                <th>

                  Attendance

                </th>


              </tr>


            </thead>






            <tbody>


              {

                students.map((student)=>(


                  <tr key={student.id}>


                    <td>

                      {student.name}

                    </td>





                    <td>


                      <input


                        type="checkbox"


                        checked={student.present}


                        onChange={() =>

                          toggleAttendance(student.id)

                        }


                      />



                      {

                        student.present

                        ?

                        " Present"

                        :

                        " Absent"

                      }



                    </td>



                  </tr>


                ))

              }



            </tbody>



          </table>





          <button


            className="btn btn-success"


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