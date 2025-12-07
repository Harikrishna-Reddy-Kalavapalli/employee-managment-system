package com.anji.www.service;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.anji.www.model.User;
import com.anji.www.repo.UserRepository;

@Service
public class UserService 
{
		@Autowired
		UserRepository userRepository;
		
		public boolean isValidCredentials(String username,String password)
		{
			User u = userRepository.findByUsername(username); // here we are taking the data of a user based
			// on provoided username
			
			if(u==null) return false; // if the retrived object is null then return false;
			
			return u.getPassword().equals(password); // if it is not null then it will check the retrived password
			// and user given password.
		}
}
