import { BrowserRouter, Route, Routes } from "react-router-dom"
import Userlayout from "./Layout/Userlayout"
import Register from "./Pages/Register"
import Login from "./Pages/Login"
import Dashboard from "./Pages/Dashboard"
import { ToastContainer, toast } from 'react-toastify';



function App() {

  return (
    <>
  <BrowserRouter>
  <ToastContainer position="top-center"/>
  <Routes>
    <Route path="/" element={<Userlayout/>}>
    <Route index element={<Login/>}/>
    <Route path="register" element={<Register/>}/>
    <Route path="dashboard" element={<Dashboard/>}/>
    </Route>
  </Routes>
  </BrowserRouter>
   
    </>
  )
}

export default App
