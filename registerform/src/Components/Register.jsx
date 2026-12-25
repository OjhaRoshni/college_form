
import React, { useState, useEffect } from 'react'

const Register = () => {

    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        gender: "",
        controlid: "",
        course: ""
    })

    const [registrationOpen, setRegistrationOpen] = useState(false)
    const [statusChecked, setStatusChecked] = useState(false)

    const [message, setMessage] = useState("")
    const [messageType, setMessageType] = useState("")
    // Check Registration Status

    useEffect(() => {

        const checkStatus = async () => {

            try {
                const response = await fetch(
                    "http://localhost/student_backend/check_registration.php"
                )

                const result = await response.json()

                if (result.success) {
                    setRegistrationOpen(result.is_open === 1)
                }

            } catch (error) {
                console.log(error)
            } finally {
                setStatusChecked(true)
            }

        }

        checkStatus()

    }, [])


    // Submit Registration Form
const handleSubmit = async (e) => {

    e.preventDefault()

    setMessage("")
    setMessageType("")

    try {

        const response = await fetch(
            "http://localhost/student_backend/register.php",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            }
        )

        const result = await response.json()

        if (result.success) {

            setMessage(result.message)
            setMessageType("success")

            setFormData({
                fullname: "",
                email: "",
                phone: "",
                gender: "",
                controlid: "",
                course: ""
            })

        } else {

            setMessage(result.message)
            setMessageType("error")

        }

    } catch (error) {

        console.log(error)
        setMessage("Control ID Already Registered")
        setMessageType("error")

    }
}
    // Checking Status Before Showing Form

    if (!statusChecked) {
        return <h2>Checking registration status...</h2>
    }

    if (!registrationOpen) {
        return (
            <div className="registration-closed">
                <h2>Registration is Currently Closed</h2>
                <p>Please try again later.</p>
            </div>
        )
    }


    // Registration Form

    return (

        <div className="container">

            <div className="form-container">

                <div className="form-header">
                    <h1>Student Registration</h1>
                    <p>Fill the details, as early as possible</p>
                </div>
                {message && (
    <p className={`form-message ${messageType}`}>
        {message}
    </p>
)}
                <form onSubmit={handleSubmit}>

                    <h3>Personal Information</h3>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                name="fullname"
                                value={formData.fullname}
                                onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                name="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                pattern="[0-9]{10}"
                                maxLength="10"
                                minLength="10"
                                name="phone"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                required
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                    </div>

                    <h3>Academic Information</h3>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Control ID</label>
                            <input
                                type="text"
                                placeholder="Enter your control ID"
                                pattern="[0-9]{7}"
                                maxLength="7"
                                minLength="7"
                                name="controlid"
                                value={formData.controlid}
                                onChange={(e) => setFormData({ ...formData, controlid: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Course</label>
                            <select
                                name="course"
                                value={formData.course}
                                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                                required
                            >
                                <option value="">Select Course</option>
                                <option value="IT">TYIT</option>
                                <option value="BT">TYBT</option>
                                <option value="BCom">TYBCom</option>
                                <option value="BMS">TYBMS</option>
                                <option value="BAF">TYBAF</option>
                            </select>
                        </div>

                    </div>

                    <button type="submit" name="register-btn">Register</button>

                </form>

                <p className="form-footer">
                    Student Registration form
                </p>

            </div>

        </div>
    )
}

export default Register
