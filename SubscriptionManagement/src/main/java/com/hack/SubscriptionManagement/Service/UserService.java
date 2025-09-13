package com.hack.SubscriptionManagement.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hack.SubscriptionManagement.Model.User;
import com.hack.SubscriptionManagement.Repository.UserRepository;

@Service
public class UserService {
	@Autowired
	private UserRepository userRepo;

	public void saveUser(User user) {
		userRepo.save(user);
	}

	public User getByEmailId(String email) {
		return userRepo.getByEmail(email);
		    
	}
	
}
