package com.hack.SubscriptionManagement.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.hack.SubscriptionManagement.Model.SubscriptionPlan;
import com.hack.SubscriptionManagement.Repository.SubscriptionPlanRepository;

@Service
public class SubscriptionPlanService {
	@Autowired
	private SubscriptionPlanRepository planRepo;
	
	public List<SubscriptionPlan> getAll(){
		return planRepo.findAll();
	}
}
