package com.hack.SubscriptionManagement.Repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.hack.SubscriptionManagement.Model.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long> {
}