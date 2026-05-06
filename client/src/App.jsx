import { useEffect, useState } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import axios from "axios"

import Navbar from "./components/navbar"
import Home from "./pages/home"
import Log from "./pages/login"
import Reg from "./pages/register"
import Users from "./pages/users"
import UserById from "./pages/userById"
import BlockUser from "./pages/blockUser"

axios.defaults.withCredentials = true

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect (() => {
    const fetchUser = async () =>{
      try {
        const res = await axios.get("http://localhost:5000")
        setUser(res.data)
      } catch (err) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])  

  if (loading) {
    return <div>loading</div>
  }

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/log" element={<Log setUser = {setUser} />}/>
        <Route path="/reg" element={<Reg />}/>
        <Route path="/users" element={<Users />}/>
        <Route path="/userById" element={<UserById />}/>
        <Route path="/blockUser" element={<BlockUser />}/>
      </Routes>

    </Router>
  )
}

export default App
