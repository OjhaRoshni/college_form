
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Admin = () => {

    const [securityKey, setSecurityKey] = useState("")
    const [message, setMessage] = useState("")
    const [messageType, setMessageType] = useState("")
    
    const navigate = useNavigate()
     
    const handleVerify = async () => {

        if (securityKey.trim() === "") {
            setMessage("Please enter security key")
            setMessageType("error")
            return
        }

        try {
            const response = await fetch(
                "http://localhost/student_backend/admin.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        securityKey: securityKey
                    })
                }
            )

            const result = await response.json()

            if (result.success) {
                setMessage(result.message)
                setMessageType("success")

                navigate("/dashboard")

            } else {
                setMessage(result.message)
                setMessageType("error")
            }

        } catch (error) {
    console.log("Verification Error:", error)
    setMessage(error.message)
    setMessageType("error")
}
    }

    return (
        <div className='admin-container'>

            <div className="admin-card">

                <h1>Admin Verification</h1>

                <input
                    type="password"
                    className={messageType === "error" ? "input-error" : ""}
                    placeholder="Enter security key"
                    value={securityKey}
                    onChange={(e) => {
                        setSecurityKey(e.target.value)
                        setMessage("")
                        setMessageType("")
                    }}
                />

                <button onClick={handleVerify}>
                    Verify Admin
                </button>

                {message && (
                    <p className={`messagess ${messageType}`}>
                        {message}
                    </p>
                )}

            </div>
        </div>
    )
}

export default Admin
