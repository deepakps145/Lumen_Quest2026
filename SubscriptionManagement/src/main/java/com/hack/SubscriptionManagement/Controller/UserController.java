package com.hack.SubscriptionManagement.Controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hack.SubscriptionManagement.Model.SubscriptionPlan;
import com.hack.SubscriptionManagement.Model.User;
import com.hack.SubscriptionManagement.Model.User.UserStatus;
import com.hack.SubscriptionManagement.DTO.UserDTO;
import com.hack.SubscriptionManagement.DTO.UserLoginDTO;
import com.hack.SubscriptionManagement.Service.SubscriptionPlanService;
import com.hack.SubscriptionManagement.Service.UserService;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;
    
    @Autowired
    private SubscriptionPlanService sps;

    @PostMapping("/signUp")
    public String addUser(@RequestBody UserDTO userData) {
        
        User user = new User();
        user.setName(userData.getName());
        user.setPhone(userData.getPhone());
        user.setEmail(userData.getEmail());
        user.setPassword(userData.getPassword());
        user.setStatus(UserStatus.inactive); 

        userService.saveUser(user);
        return "Added Successfully";
    }
    
    @PostMapping("/login")
    public String userLogin(@RequestBody UserLoginDTO data) {
    	
    	String email=data.getEmail();
		String password=data.getPassword();
		User user=userService.getByEmailId(email);
		 if (user == null) {
		        return "Invalid credentials";
		    }

		    if (!user.getPassword().equals(password)) {
		        return ("Invalid Password");
		    }
		    return "Login Successfull";
    }
    @GetMapping("/mySubscription")
    public List<SubscriptionPlan> getAll(){
    	return sps.getAll();
    }
}
