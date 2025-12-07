import React from 'react'
import Header from './components/Header'
import { BrowserRouter,Routes,Route,Navigate } from 'react-router-dom'
import Login from './components/Login'
import Footer from './components/Footer'
import EmployeeList from './components/EmployeeList'
import CreateEmployee from './components/CreateEmployee'
import UpdateEmployee from './components/UpdateEmployee'
function PrivateRoute({ children }) 
{
  return localStorage.getItem("logged") ? children : <Navigate to="/login" />;
}

const App = () => {
  return (
    <div className='bg-color'>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route exact path='/login' element={<Login/>} ></Route>
        <Route path="/" element={<PrivateRoute><EmployeeList/></PrivateRoute>}/>
        <Route path="/add-emp" element={<PrivateRoute><CreateEmployee/></PrivateRoute>}/>
        <Route path="/update/:id" element={<PrivateRoute><UpdateEmployee/></PrivateRoute>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
    </div>
  )
}

export default App
