
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const Dashboard = () => {

    const navigate = useNavigate()

    const [isOpen, setIsOpen] = useState(false)

    const [students, setStudents] = useState([])
    const [totalStudents, setTotalStudents] = useState(0)


    // Get Registration Status

    useEffect(() => {

        const getRegistrationStatus = async () => {

            try {

                const response = await fetch(
                    "http://localhost/student_backend/check_registration.php"
                )

                const result = await response.json()

                if (result.success) {

                    setIsOpen(Number(result.is_open) === 1)

                }

            } catch (error) {

                console.log(error)

            }

        }

        getRegistrationStatus()

    }, [])


    // Get All Students

    useEffect(() => {

        const getStudents = async () => {

            try {

                const response = await fetch(
                    "http://localhost/student_backend/get_students.php",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                )

                const result = await response.json()

                console.log("Student Data:", result)

                if (result.success) {

                    setStudents(result.students)
                    setTotalStudents(result.total_students)

                } else {

                    console.log(result.message)

                }

            } catch (error) {

                console.log(error)

            }

        }

        getStudents()

    }, [])


    // Admin Logout

    const handleLogout = async () => {

        try {

            const response = await fetch(
                "http://localhost/student_backend/logout.php",
                {
                    method: "POST",
                    credentials: "include"
                }
            )

            const result = await response.json()

            if (result.success) {

                alert(result.message)
                navigate("/admin", { replace: true })

            } else {

                alert("Logout failed")

            }

        } catch (error) {

            console.log(error)
            alert("Logout failed")

        }

    }


    // Start and Stop Registration

   
const handleRegistration = async (status) => {

    try {

        const response = await fetch(
            "http://localhost/student_backend/update_registration.php",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    is_open: status
                })
            }
        )

        const text = await response.text()

        console.log("Response Status:", response.status)
        console.log("PHP Response:", text)

        const result = JSON.parse(text)

        if (result.success) {

            setIsOpen(status === 1)
            alert(result.message)

        } else {

            alert(result.message)

        }

    } catch (error) {

        console.log("Actual Error:", error)
        alert("Something went wrong")

    }

}
const handleDownload = () => {

    let csv = "Student ID,Full Name,Email,Phone,Gender,Control ID,Course\n"

    students.forEach((student) => {

        csv += `${student.student_id},${student.fullname},${student.email},${student.phone},${student.gender},${student.controlid},${student.course}\n`

    })

    const file = new Blob([csv], { type: "text/csv" })

    const link = document.createElement("a")

    link.href = URL.createObjectURL(file)
    link.download = "Student_Data.csv"

    link.click()

}


    return (

        <div className="dashboard-container">

            <div className="dashboard-header">

                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage Student Registrations</p>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>


            <div className="dashboard-content">

                <div className="dashboard-card">
                    <h3>Total Students</h3>
                    <h2>{totalStudents}</h2>
                </div>

                <div className="dashboard-card">
                    <h3>Registration Status</h3>

                    <h2 className={isOpen ? "open" : "closed"}>
                        {isOpen ? "Open" : "Closed"}
                    </h2>
                </div>

            </div>


            {/* Registration Control */}

            <div className="dashboard-card registration-control">

                <h3>Registration Control</h3>

                <p>
                    Current Status:

                    <strong className={isOpen ? "open" : "closed"}>
                        {isOpen ? " Open" : " Closed"}
                    </strong>
                </p>

                <div className="control-buttons">

                    <button
                        className="start-btn"
                        onClick={() => handleRegistration(1)}
                        disabled={isOpen}
                    >
                        Start Registration
                    </button>

                    <button
                        className="stop-btn"
                        onClick={() => handleRegistration(0)}
                        disabled={!isOpen}
                    >
                        Stop Registration
                    </button>

                </div>

            </div>


            {/* Registered Students Table */}

            <div className="dashboard-card student-table-section">

              <div className="student-table-header">

                      <h3>Registered Students</h3>

                       <button onClick={handleDownload} disabled={students.length === 0}>
                       Download CSV
                       </button>

            </div>

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Gender</th>
                                <th>Control ID</th>
                                <th>Course</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr key={student.student_id}>
                                    <td>{student.student_id}</td>
                                    <td>{student.fullname}</td>
                                    <td>{student.email}</td>
                                    <td>{student.phone}</td>
                                    <td>{student.gender}</td>
                                    <td>{student.controlid}</td>
                                    <td>{student.course}</td>
                                </tr>

                            ))}

                            {students.length === 0 && (

                                <tr>
                                    <td colSpan="7">
                                        No students registered yet.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    )

}

export default Dashboard
