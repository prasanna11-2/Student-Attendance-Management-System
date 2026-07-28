import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


function Login() {


  const navigate = useNavigate();


  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [role, setRole] = useState("Student");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);




  const handleLogin = async (e) => {


    e.preventDefault();



    if (!email || !password) {

      setError("Please enter Email and Password");

      return;

    }




    try {


      setLoading(true);

      setError("");



      const response = await api.post(
        "/auth/login",
        {
          email,
          password
        }
      );



      console.log(
        "Login Response:",
        response.data
      );





      // Save JWT Token

      localStorage.setItem(
        "token",
        response.data.token
      );




      // Save User Details

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );






      // Verify local storage

      console.log(
        "Saved Token:",
        localStorage.getItem("token")
      );


      console.log(
        "Saved User:",
        localStorage.getItem("user")
      );





      alert("Login Successful");




      navigate("/dashboard");





    } catch(error) {


      console.log(
        "Login Error:",
        error
      );


      setError(

        error.response?.data?.message ||
        "Login failed"

      );



    } finally {


      setLoading(false);


    }


  };






  return (


    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        backgroundColor:"#f8f9fa"
      }}
    >



      <div
        className="card shadow p-4"
        style={{
          width:"400px"
        }}
      >



        <h2 className="text-center text-primary mb-3">

          Student Attendance Management System

        </h2>



        <p className="text-center text-muted">

          Login to Continue

        </p>





        {
          error &&

          <div className="alert alert-danger">

            {error}

          </div>

        }







        <form onSubmit={handleLogin}>



          <div className="mb-3">


            <label className="form-label">

              Login As

            </label>



            <select

              className="form-select"

              value={role}

              onChange={(e)=>
                setRole(e.target.value)
              }

            >

              <option>
                Student
              </option>

              <option>
                Teacher
              </option>

              <option>
                Admin
              </option>


            </select>



          </div>








          <div className="mb-3">


            <label className="form-label">

              Email

            </label>



            <input

              type="email"

              className="form-control"

              placeholder="Enter Email"

              value={email}

              onChange={(e)=>
                setEmail(e.target.value)
              }

            />


          </div>







          <div className="mb-3">


            <label className="form-label">

              Password

            </label>



            <input


              type={
                showPassword
                ?
                "text"
                :
                "password"
              }


              className="form-control"


              placeholder="Enter Password"


              value={password}


              onChange={(e)=>
                setPassword(e.target.value)
              }


            />


          </div>







          <div className="form-check mb-3">


            <input

              className="form-check-input"

              type="checkbox"

              checked={showPassword}

              onChange={() =>
                setShowPassword(!showPassword)
              }

            />



            <label className="form-check-label">

              Show Password

            </label>


          </div>








          <button

            type="submit"

            className="btn btn-primary w-100"

            disabled={loading}

          >


            {
              loading
              ?
              "Logging in..."
              :
              "Login"
            }


          </button>





        </form>




      </div>




    </div>


  );

}


export default Login;