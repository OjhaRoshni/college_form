
import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {

    const [isAdmin, setIsAdmin] = useState(null)

    useEffect(() => {

        const checkAdmin = async () => {

            try {

                const response = await fetch(
                    "http://localhost/student_backend/check_admin.php",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                )

                const result = await response.json()

                if (result.success) {
                    setIsAdmin(true)
                } else {
                    setIsAdmin(false)
                }

            } catch (error) {

                console.log(error)
                setIsAdmin(false)

            }

        }

        checkAdmin()

    }, [])

    if (isAdmin === null) {
        return <h2>Checking Admin Access...</h2>
    }

    if (!isAdmin) {
        return <Navigate to="/admin" replace />
    }

    return children
}

export default ProtectedRoute
