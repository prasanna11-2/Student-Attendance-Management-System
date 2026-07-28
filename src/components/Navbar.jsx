import { useNavigate } from "react-router-dom";


function Navbar() {


  const navigate = useNavigate();



  const handleLogout = () => {


    // Remove JWT token

    localStorage.removeItem("token");


    // Remove user details

    localStorage.removeItem("user");



    alert("Logged out successfully");



    // Redirect to Login page

    navigate("/");


  };




  return (


    <nav className="navbar navbar-dark bg-primary px-4">


      <span className="navbar-brand mb-0 h1">

        Student Attendance Management System

      </span>





      <button

        className="btn btn-light"

        onClick={handleLogout}

      >

        Logout

      </button>




    </nav>


  );

}


export default Navbar;