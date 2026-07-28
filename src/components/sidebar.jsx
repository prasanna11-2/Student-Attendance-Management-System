import { Link } from "react-router-dom";


function Sidebar() {


  const user = JSON.parse(
    localStorage.getItem("user")
  );


  const role = user?.role;



  return (

    <div

      className="bg-dark text-white p-3"

      style={{

        width:"220px",

        minHeight:"100vh"

      }}

    >



      <h4 className="text-center mb-4">

        Menu

      </h4>





      <ul className="nav flex-column">





        {/* COMMON */}

        <li className="nav-item mb-3">

          <Link

            to="/dashboard"

            className="nav-link text-white"

          >

            🏠 Dashboard

          </Link>

        </li>








        {/* =====================
            ADMIN MENU
        ====================== */}


        {
          role === "Admin" &&

          <>


            <li className="nav-item mb-3">

              <Link

                to="/students"

                className="nav-link text-white"

              >

                👨‍🎓 Students

              </Link>

            </li>





            <li className="nav-item mb-3">

              <Link

                to="/teachers"

                className="nav-link text-white"

              >

                👨‍🏫 Teachers

              </Link>

            </li>


          </>

        }







        {/* =====================
            ADMIN + TEACHER
        ====================== */}



        {
          (role==="Admin" || role==="Teacher") &&


          <>


            <li className="nav-item mb-3">

              <Link

                to="/attendance"

                className="nav-link text-white"

              >

                📅 Attendance

              </Link>

            </li>





            <li className="nav-item mb-3">

              <Link

                to="/attendance-reports"

                className="nav-link text-white"

              >

                📋 Attendance Reports

              </Link>

            </li>





            <li className="nav-item mb-3">

              <Link

                to="/reports"

                className="nav-link text-white"

              >

                📊 Reports

              </Link>

            </li>



          </>


        }








        {/* =====================
            STUDENT MENU
        ====================== */}



        {

          role==="Student" &&


          <>


            <li className="nav-item mb-3">

              <Link

                to="/student-profile"

                className="nav-link text-white"

              >

                👤 My Profile

              </Link>


            </li>





            <li className="nav-item mb-3">

              <Link

                to="/my-attendance"

                className="nav-link text-white"

              >

                📅 My Attendance

              </Link>


            </li>



          </>


        }





      </ul>



    </div>


  );


}


export default Sidebar;