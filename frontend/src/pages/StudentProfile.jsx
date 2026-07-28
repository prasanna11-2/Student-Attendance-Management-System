import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";


function StudentProfile() {


    const [studentData, setStudentData] = useState(null);

    const [loading, setLoading] = useState(true);



    useEffect(() => {

        fetchStudentProfile();

    }, []);





    const fetchStudentProfile = async () => {


        try {


            const user = JSON.parse(
                localStorage.getItem("user")
            );



            console.log(
                "Logged User:",
                user
            );



            const email = user.email;



            const response = await api.get(

                `/attendance/student/profile/${email}`

            );



            console.log(
                "Student Profile:",
                response.data
            );



            setStudentData(response.data);



        } catch(error) {


            console.log(
                "Profile Error:",
                error
            );


        } finally {


            setLoading(false);


        }


    };






    return (

        <>


            <Navbar />


            <div className="d-flex">


                <Sidebar />



                <div className="container mt-4">



                    {
                        loading ?


                        (

                            <h5>
                                Loading student details...
                            </h5>

                        )


                        : !studentData ?


                        (

                            <h5>
                                Student not found
                            </h5>

                        )


                        :


                        (

                            <>


                                <h2 className="mb-4">

                                    Student Profile

                                </h2>




                                <div className="card shadow p-3 mb-4">


                                    <h4>

                                        {studentData.student.name}

                                    </h4>



                                    <p>

                                        <b>
                                            Roll Number:
                                        </b>

                                        {" "}

                                        {studentData.student.rollNumber}

                                    </p>



                                    <p>

                                        <b>
                                            Email:
                                        </b>

                                        {" "}

                                        {studentData.student.email}

                                    </p>



                                    <p>

                                        <b>
                                            Department:
                                        </b>

                                        {" "}

                                        {studentData.student.department}

                                    </p>



                                </div>






                                <h4>

                                    Attendance History

                                </h4>






                                <table className="table table-bordered table-striped mt-3">


                                    <thead className="table-dark">


                                        <tr>

                                            <th>
                                                Date
                                            </th>


                                            <th>
                                                Status
                                            </th>


                                        </tr>


                                    </thead>





                                    <tbody>


                                    {

                                        studentData.attendance.length > 0 ?


                                        studentData.attendance.map(

                                            (record,index)=>(


                                                <tr key={index}>


                                                    <td>

                                                        {
                                                            new Date(
                                                                record.date
                                                            ).toLocaleDateString()
                                                        }

                                                    </td>


                                                    <td>

                                                        {record.status}

                                                    </td>


                                                </tr>


                                            )

                                        )


                                        :


                                        (

                                            <tr>

                                                <td
                                                colSpan="2"
                                                className="text-center"
                                                >

                                                    No attendance records found

                                                </td>


                                            </tr>

                                        )

                                    }



                                    </tbody>


                                </table>




                            </>


                        )

                    }




                </div>



            </div>



        </>


    );


}


export default StudentProfile;