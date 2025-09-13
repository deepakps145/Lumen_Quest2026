package com.hack.SubscriptionManagement.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hack.SubscriptionManagement.Model.Subscription;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

}