import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import { Link } from "react-router-dom";


function AttendanceReports() {


    const [attendance, setAttendance] = useState([]);

    const [filteredAttendance, setFilteredAttendance] = useState([]);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    const [loading, setLoading] = useState(true);





    useEffect(() => {

        fetchAttendance();

    }, []);






    const fetchAttendance = async () => {


        try {


            const response = await api.get("/attendance");


            console.log(
                "Attendance Reports:",
                response.data
            );


            setAttendance(response.data);

            setFilteredAttendance(response.data);



        } catch(error) {


            console.log(error);



        } finally {


            setLoading(false);


        }


    };







    useEffect(() => {


        let data = attendance;



        // Search filter

        if(search !== ""){


            data = data.filter((record)=>



                record.student.name
                .toLowerCase()
                .includes(search.toLowerCase())

                ||

                record.student.rollNumber
                .toLowerCase()
                .includes(search.toLowerCase())



            );


        }






        // Status filter

        if(statusFilter !== "All"){


            data = data.filter((record)=>



                record.attendance.some(

                    (item)=>

                    item.status === statusFilter

                )


            );


        }




        setFilteredAttendance(data);



    },[search,statusFilter,attendance]);










    return (

        <>


            <Navbar />



            <div className="d-flex">


                <Sidebar />



                <div className="container mt-4">



                    <h2 className="mb-4">

                        Attendance Reports

                    </h2>






                    <div className="row mb-3">



                        <div className="col-md-6">


                            <input


                                type="text"


                                className="form-control"


                                placeholder="Search student name or roll number"


                                value={search}


                                onChange={(e)=>
                                    setSearch(e.target.value)
                                }


                            />


                        </div>






                        <div className="col-md-3">


                            <select


                                className="form-select"


                                value={statusFilter}


                                onChange={(e)=>
                                    setStatusFilter(e.target.value)
                                }


                            >


                                <option value="All">
                                    All
                                </option>


                                <option value="Present">
                                    Present
                                </option>


                                <option value="Absent">
                                    Absent
                                </option>



                            </select>



                        </div>



                    </div>









                    {

                    loading ?


                    (

                        <h5>
                            Loading attendance reports...
                        </h5>


                    )


                    :


                    (



                    <table className="table table-bordered table-striped shadow">



                        <thead className="table-dark">



                            <tr>


                                <th>
                                    Name
                                </th>


                                <th>
                                    Roll Number
                                </th>


                                <th>
                                    Total Classes
                                </th>


                                <th>
                                    Present
                                </th>


                                <th>
                                    Absent
                                </th>


                                <th>
                                    Percentage
                                </th>


                                <th>
                                    Action
                                </th>


                            </tr>



                        </thead>







                        <tbody>




                        {


                        filteredAttendance.map((studentRecord)=>{



                            const total =

                            studentRecord.attendance.length;




                            const present =

                            studentRecord.attendance.filter(

                                (item)=>

                                item.status === "Present"

                            ).length;





                            const absent =

                            studentRecord.attendance.filter(

                                (item)=>

                                item.status === "Absent"

                            ).length;





                            const percentage =


                            total === 0

                            ?

                            0

                            :

                            ((present / total) * 100)
                            .toFixed(2);






                            return (



                            <tr key={studentRecord.student._id}>


                                <td>

                                    {studentRecord.student.name}

                                </td>



                                <td>

                                    {studentRecord.student.rollNumber}

                                </td>




                                <td>

                                    {total}

                                </td>





                                <td className="text-success">

                                    {present}

                                </td>




                                <td className="text-danger">

                                    {absent}

                                </td>





                                <td>

                                    {percentage}%

                                </td>





                                <td>



                                    <Link


                                        to={`/student-profile/${studentRecord.student._id}`}


                                        className="btn btn-primary btn-sm"


                                    >

                                        View


                                    </Link>



                                </td>




                            </tr>



                            );



                        })


                        }




                        </tbody>





                    </table>



                    )


                    }




                </div>



            </div>



        </>


    );


}


export default AttendanceReports;