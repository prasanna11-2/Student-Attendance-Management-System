import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";


function Dashboard() {


  const [dashboard, setDashboard] = useState({

    totalStudents: 0,

    presentStudents: 0,

    absentStudents: 0,

    attendancePercentage: "0%"

  });



  useEffect(() => {

    fetchDashboard();

  }, []);




  const fetchDashboard = async () => {

    try {


      const response = await api.get("/dashboard");


      console.log(
        "Dashboard Data:",
        response.data
      );


      setDashboard(response.data);



    } catch(error) {


      console.log(
        "Dashboard Error:",
        error
      );


    }

  };





  return (

    <>

      <Navbar />


      <div className="d-flex">


        <Sidebar />


        <div className="container mt-4">


          <h2 className="mb-4">
            Dashboard
          </h2>



          <div className="row">



            <div className="col-md-3">

              <div className="card shadow text-center p-3">

                <h3>
                  {dashboard.totalStudents}
                </h3>

                <p>
                  Total Students
                </p>

              </div>

            </div>





            <div className="col-md-3">

              <div className="card shadow text-center p-3">

                <h3>
                  {dashboard.presentStudents}
                </h3>

                <p>
                  Present Students
                </p>

              </div>

            </div>






            <div className="col-md-3">

              <div className="card shadow text-center p-3">

                <h3>
                  {dashboard.absentStudents}
                </h3>

                <p>
                  Absent Students
                </p>

              </div>

            </div>







            <div className="col-md-3">

              <div className="card shadow text-center p-3">

                <h3>
                  {dashboard.attendancePercentage}
                </h3>

                <p>
                  Attendance %
                </p>

              </div>

            </div>



          </div>



        </div>


      </div>


    </>

  );

}


export default Dashboard;