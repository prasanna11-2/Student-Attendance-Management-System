import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import api from "../services/api";


function MyAttendance() {


    const [studentData, setStudentData] = useState(null);

    const [loading, setLoading] = useState(true);



    useEffect(() => {

        fetchMyAttendance();

    }, []);




    const fetchMyAttendance = async () => {


        try {


            const user = JSON.parse(
                localStorage.getItem("user")
            );


            console.log(
                "Logged Student:",
                user
            );



            const response = await api.get(

                `/attendance/student/profile/${user.email}`

            );



            console.log(
                "My Attendance Data:",
                response.data
            );



            setStudentData(response.data);



        } catch(error) {


            console.log(
                "Attendance Error:",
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
                                Loading attendance...
                            </h5>

                        )



                        : !studentData ?


                        (

                            <h5>
                                Attendance details not found
                            </h5>

                        )



                        :


                        (

                            <>


                                <h2 className="mb-4">

                                    My Attendance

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


export default MyAttendance;