package com.hack.SubscriptionManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;

import com.hack.SubscriptionManagement.Model.User;

public interface UserRepository extends JpaRepository<User, Integer>{
	User getByEmail(@Param("email") String email);
}
