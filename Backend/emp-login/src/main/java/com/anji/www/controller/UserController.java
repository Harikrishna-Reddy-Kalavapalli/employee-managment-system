package com.anji.www.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.anji.www.service.UserService;

@RestController
@RequestMapping("/login")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController 
{
	@Autowired
	UserService userService;
	@PostMapping("/credentials")
	public boolean isValidCredentials(@RequestBody Map<String,String> data)
	{
		return userService.isValidCredentials(data.get("username"),data.get("password"));
	}
}
