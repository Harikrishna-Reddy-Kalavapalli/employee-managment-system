import React from 'react'
import {useNavigate} from 'react-router-dom'
const Header = () => {
    const navigate = useNavigate();
    const handleClick =(e)=>{
            e.preventDefault();
            localStorage.removeItem("logged");
            navigate('/login');
    }
  return (
    <nav className='navbar navbar-expand-large navbar-light bg-light fixed-top'>
    <div className="container">
      <a href='' className='navbar-brand fw-bold'>BrideSoft</a>
      {
        localStorage.getItem("logged") && 
        <button className='btn btn-primary' onClick={handleClick}>logout</button>
      }
    </div>
    </nav>
  )
}

export default Header
