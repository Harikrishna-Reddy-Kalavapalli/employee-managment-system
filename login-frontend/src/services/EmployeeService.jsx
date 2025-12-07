import React from 'react'
import axios from 'axios'
const EMPLOYEE_API = "http://localhost:6060/employ/table"
class EmployeeService
{
    addEmployee(employee)
    {
        return axios.post(EMPLOYEE_API,employee);
    }
    getAll()
    {
        return axios.get(EMPLOYEE_API);
    }
    getById(employeeId)
    {
        return axios.get(EMPLOYEE_API+'/'+employeeId);
    }
    updateEmp(employeeId,employee)
    {
        return axios.put(EMPLOYEE_API+'/'+employeeId,employee);
    }
    deleteEmp(employeeId)
    {
        return axios.delete(EMPLOYEE_API+'/'+employeeId);
    }
}
export default new EmployeeService();
