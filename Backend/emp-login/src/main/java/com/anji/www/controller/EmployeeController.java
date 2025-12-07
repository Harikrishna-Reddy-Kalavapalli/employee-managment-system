package com.anji.www.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.anji.www.model.Employee;
import com.anji.www.service.EmployeeService;

@RestController
@RequestMapping("/employ")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {
	
	@Autowired
	EmployeeService employeeService;
	
	@PostMapping("/table")
	public Employee addEmployee(@RequestBody Employee employee)
	{
		return employeeService.addEmployee(employee);
	}
	
	@GetMapping("/table")
	public List<Employee> getAll()
	{
		return employeeService.getAll();
	}

	@GetMapping("/table/{id}")
	public Employee getById(@PathVariable Long id)
	{
		return employeeService.getById(id);
	}
	
	@PutMapping("/table/{id}")
	public ResponseEntity<Employee> updateEmp(@PathVariable Long id,@RequestBody Employee employee)
	{
		return employeeService.updateEmp(id,employee);
	}
	
	@DeleteMapping("/table/{id}")
	public ResponseEntity<HttpStatus> deleteEmp(@PathVariable Long id)
	{
		return employeeService.deleteEmp(id);
	}
}
