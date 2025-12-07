package com.anji.www.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.anji.www.model.User;

@Repository
public interface UserRepository extends JpaRepository<User,Long>
{
	public User findByUsername(String username);
}
