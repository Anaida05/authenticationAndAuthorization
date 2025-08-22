import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = ({children}) => {
    const {token} = useSelector((state)=>state.auth)
  return (
    <div>
        {token ? children : <Navigate to={"/"}/>}
    </div>
  )
}

export default ProtectedRoutes