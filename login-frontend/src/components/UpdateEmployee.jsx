import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import EmployeeService from '../services/EmployeeService';

const UpdateEmployee = () => {

    let navigate = useNavigate();
    const {id} = useParams();


    const [name,setName] = useState("");
    const [doj,setDoj] = useState("");
    const [department,setDepartment] = useState(
        {
            deptName:"",designation:""
        }
    )

    useEffect(()=>{
    EmployeeService.getById(id).then(res=>{
        setName(res.data.name);
        setDoj(res.data.doj);
        setDepartment({
          deptName: res.data.dept.deptName,
          designation: res.data.dept.designation
        })
    })
  },[])

   const handleCancle =(e)=>{
    e.preventDefault();
    navigate("/");
   }
   const handleSubmit = (e) => {
    e.preventDefault();

    const updatedEmp = {
      name,
      doj,
      dept: {
        deptName: department.deptName,
        designation: department.designation
      }
    };

    EmployeeService.updateEmp(id, updatedEmp).then(() => {
      navigate("/");
    });
  };

   
  return (
   <div className="mt-5">
            <div className='container pt-3'>
                <div className="card offset-3 w-50 p-3">
                    <h3 className='text-center text-info'>Update The Records</h3>
                    <form>
                        <input type="text" name="name" id="name"
                        className="form-control" value={name} 
                        onChange={(e)=>setName(e.target.value)}
                        autoComplete='off'
                        placeholder='name'/>
                        <br/>
                        <input type="text" name="doj" id="doj"
                        className="form-control" value={doj}
                        onChange={(e)=>{setDoj(e.target.value)}}
                        placeholder='doj' autoComplete='off'/>
                        <br/>
                        <input type="text" name="deptName" id="deptName"
                        className="form-control" value={department.deptName}
                        autoComplete='off' onChange={(e)=>setDepartment({...department,deptName:e.target.value}) }
                        placeholder='department name'/>
                        <br/>
                        <input type="text" name="designation" id="designation"
                        className='form-control' value={department.designation}
                        autoComplete='off' onChange={(e)=>setDepartment({...department,designation:e.target.value})}
                        placeholder='designation'/>
                        
                        <button className="btn btn-danger w-25 mt-3" onClick={handleCancle}>cancle</button>
                        <button className="btn btn-primary w-25 mt-3 float-end" onClick={handleSubmit}>submit</button>
                    </form>
                </div>

            </div> 
    </div>
  )
}

export default UpdateEmployee
