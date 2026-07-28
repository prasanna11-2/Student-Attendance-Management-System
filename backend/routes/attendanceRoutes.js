const express = require("express");

const router = express.Router();


const Attendance = require("../models/Attendance");
const Student = require("../models/Student");


const {
    authMiddleware,
    authorizeRoles
} = require("../middleware/authMiddleware");




// ==========================
// Mark Attendance
// Admin + Teacher
// ==========================

router.post(
    "/",
    authMiddleware,
    authorizeRoles("Admin", "Teacher"),

    async (req, res) => {

        try {


            const attendance = await Attendance.insertMany(req.body);


            res.status(201).json({

                message: "Attendance marked successfully",

                attendance

            });



        } catch(error) {


            res.status(500).json({

                message:error.message

            });


        }

    }

);





// ==========================
// Get All Attendance Reports
// Admin + Teacher
// ==========================

router.get(
    "/",
    authMiddleware,
    authorizeRoles("Admin","Teacher"),

    async(req,res)=>{


        try{


            const students = await Student.find();



            const reports = await Promise.all(


                students.map(async(student)=>{


                    const attendance = await Attendance.find({

                        student:student._id

                    });



                    return {


                        student:{


                            _id:student._id,

                            name:student.name,

                            rollNumber:student.rollNumber,

                            email:student.email,

                            department:student.department


                        },


                        attendance


                    };


                })

            );



            res.json(reports);



        }catch(error){


            res.status(500).json({

                message:error.message

            });


        }


    }

);







// ==========================
// Student Profile + Attendance
// Search By Email
// Admin + Teacher + Student
// ==========================


router.get(

    "/student/profile/:email",

    authMiddleware,

    authorizeRoles(
        "Admin",
        "Teacher",
        "Student"
    ),


    async(req,res)=>{


        try{


            const student = await Student.findOne({

                email:req.params.email

            });




            if(!student){


                return res.status(404).json({

                    message:"Student not found"

                });


            }





            const attendance = await Attendance.find({

                student:student._id

            })
            .sort({

                date:-1

            });





            res.json({


                student:{


                    _id:student._id,

                    name:student.name,

                    rollNumber:student.rollNumber,

                    email:student.email,

                    department:student.department


                },


                attendance


            });





        }catch(error){


            res.status(500).json({

                message:error.message

            });


        }


    }

);







// ==========================
// Attendance Report
// Admin + Teacher
// ==========================


router.get(

    "/report/all",

    authMiddleware,

    authorizeRoles(
        "Admin",
        "Teacher"
    ),


    async(req,res)=>{


        try{


            const report = await Attendance.find()

            .populate("student")

            .sort({

                date:-1

            });



            res.json(report);



        }catch(error){


            res.status(500).json({

                message:error.message

            });


        }


    }

);







// ==========================
// Update Attendance
// Admin + Teacher
// ==========================


router.put(

    "/:id",

    authMiddleware,

    authorizeRoles(
        "Admin",
        "Teacher"
    ),


    async(req,res)=>{


        try{


            const attendance = await Attendance.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new:true
                }

            )
            .populate("student");





            if(!attendance){


                return res.status(404).json({

                    message:"Attendance record not found"

                });


            }




            res.json({

                message:"Attendance updated successfully",

                attendance

            });




        }catch(error){


            res.status(500).json({

                message:error.message

            });


        }


    }

);







// ==========================
// Delete Attendance
// Admin Only
// ==========================


router.delete(

    "/:id",

    authMiddleware,

    authorizeRoles("Admin"),


    async(req,res)=>{


        try{


            const attendance = await Attendance.findByIdAndDelete(

                req.params.id

            );





            if(!attendance){


                return res.status(404).json({

                    message:"Attendance record not found"

                });


            }




            res.json({

                message:"Attendance deleted successfully"

            });




        }catch(error){


            res.status(500).json({

                message:error.message

            });


        }


    }

);





module.exports = router;