package com.anji.www.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.anji.www.exception.ResourceNotFoundException;
import com.anji.www.model.Employee;
import com.anji.www.repo.EmployeeRepository;

@Service
public class EmployeeService 
{
	@Autowired
	EmployeeRepository employeeRepository;
	public Employee addEmployee(Employee employee)
	{
		return employeeRepository.save(employee);
	}
	
	
	public List<Employee> getAll()
	{
		return employeeRepository.findAll();
	}
	
	public Employee getById(Long id)
	{
		return employeeRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("Id Not Found"));

	}

	public ResponseEntity<Employee> updateEmp(Long id,Employee employee)
	{
		if(employeeRepository.existsById(id))
		{
			Employee existingEmp = employeeRepository.findById(id).orElseThrow(()->  new ResourceNotFoundException("id not found"));
			existingEmp.setName(employee.getName());
			existingEmp.setDoj(employee.getDoj());
			existingEmp.setDept(employee.getDept());
			employeeRepository.save(existingEmp);
			return new ResponseEntity<>(existingEmp,HttpStatus.OK);
			
		}
		else
		{
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}
	
	public ResponseEntity<HttpStatus> deleteEmp(Long id)
	{
		Employee e = employeeRepository.findById(id).orElseThrow(()-> new ResourceNotFoundException("id not found"));
		employeeRepository.delete(e);
		return new  ResponseEntity<>(HttpStatus.OK);
	}
}
