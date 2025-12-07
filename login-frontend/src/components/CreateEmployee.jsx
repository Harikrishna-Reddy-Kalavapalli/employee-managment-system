import React from 'react'
import { useState} from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeService from '../services/EmployeeService'
const CreateEmployee = () => 
{
  const navigate = useNavigate();
  const [employee,setEmployee] = useState({
    name:"",
    doj :"",
    dept:{
      deptName:"",
      designation:""
    }
});
  const [errors,setErrors] = useState({
    name:"",
    doj:"",
    deptName:"",
    designation:""
  });

  const handleChange=(e)=>{
      e.preventDefault();
      const {name,value} = e.target;
      if(name =="name" || name =="doj")
      {
          setEmployee({...employee,[name]:value});
      }
      else{
        setEmployee({...employee,dept:{...employee.dept,[name]:value}});
      }
      setErrors({...errors,[name]:""});
  }
  const handleCancle=(e)=>{
      e.preventDefault();
      navigate("/");
  }
  const handleSubmit = (e) => {
  e.preventDefault();

  if (validate()) {
    const formattedDate = dateFormat(employee.doj);

    const employeeData = {
      ...employee,
      doj: formattedDate
    };

    EmployeeService.addEmployee(employeeData).then(res => {
      navigate("/");
    });
  }
};


  const validate=(e)=>{
    const formErrors = {};
    let isValid = true;

    if(!employee.name)
    {
      formErrors.name = "name is mandatory";
      isValid= false;
    }
    if(!employee.doj)
    {
      formErrors.doj = "date is mandatory";
      isValid=false;
    }
    if(!employee.dept.deptName)
    {
      formErrors.deptName="department name is mandatory";
      isValid=false;
    }
    if(!employee.dept.designation)
    {
      formErrors.designation="designation is mandatory";
      isValid=false;
    }
    setErrors(formErrors);
    return isValid;
  }

  const dateFormat=(date)=>{
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2,"0");
      const month = String(d.getMonth()+1).padStart(2,"0");
      const year = d.getFullYear();
      return `${day}-${month}-${year}`;
  }
  return (
    <div className='mt-5'>
      <div className='container pt-3'>
           <div className="card w-50 offset-3 p-3 mt-5">
              <h3 className='text-center mb-4'>Employee details form</h3>
              <form>
                <input type='text' name='name' id='name' placeholder='name'
                autoComplete='off' value={employee.name} className='form-control'
                onChange={handleChange}/>
                
                {errors.name && <small className='text-danger'>{errors.name}</small>}
               <br/><br/>
                <input type='date' name='doj' id='doj' placeholder='doj'
                value={employee.doj} className='form-control' onChange={handleChange}/>
                
                {errors.doj && <small className='text-danger'>{errors.doj}</small>}
                <br/><br/>
                <input type='text' name='deptName' id='deptName' placeholder='department Name'
                autoComplete='off' value={employee.dept.deptName} className='form-control'
                onChange={handleChange}/>
                
                {errors.deptName && <small className='text-danger'>{errors.deptName}</small>}
                <br/><br/>
                <input type='text' name='designation' id='designation' placeholder='designation'
                autoComplete='off' value={employee.dept.designation} className='form-control'
                onChange={handleChange}/>
                
                {errors.designation && <small className='text-danger'>{errors.designation}</small>}
                <br/><br/>
                <button className='btn btn-danger w-20' onClick={handleCancle}>cancle</button>
                <button className='btn btn-primary w-20 float-end' onClick={handleSubmit}>submit</button>
                
              </form>
          </div>
      </div>
    </div>
  )
}

export default CreateEmployee
