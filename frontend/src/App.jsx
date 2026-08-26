import { BrowserRouter, Route, Routes } from "react-router-dom"
import Userlayout from "./Layout/Userlayout"
import Register from "./Pages/Register"
import Login from "./Pages/Login"


function App() {

  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Userlayout/>}>
    <Route index element={<Login/>}/>
    <Route path="register" element={<Register/>}/>
    </Route>
  </Routes>
  </BrowserRouter>
   
    </>
  )
}

export default App
