import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserServices from '../services/UserServices'
const Login = () => {
    const [user,setUser] = useState({username:"",password:""});
    const [error,setError] = useState("");
    const navigate = useNavigate();
    const handleSubmit=(e)=>{
            e.preventDefault();
            UserServices.isValidCredentials(user).then(res=>{
                if(res.data==true)
                {
                    localStorage.setItem("logged","true");
                    navigate("/");

                }
                else
                {
                    setError("Invalid Username or Password");

                }
            })

    }
  return (
    <div className='mt-5 pt-5'>
        <div className='card p-5 w-50 offset-3'>
            <form>
                     <input type='text' className='form-controll my-5 w-100'  autoComplete='off' placeholder='username'
                      value={user.username} onChange={(e)=>setUser({...user,username:e.target.value})}/>
                     <input type='password' className='form-controll w-100' placeholder='password'
                     value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})}/>
                     {error && <small className="text-danger">{error}</small>}
                     <button className='btn btn-primary mt-4 w-100' onClick={handleSubmit}>submit</button>
            </form>
        </div>
    </div>
  )
}

export default Login
