package com.mdhe.jurvey.identity.repository;

import com.mdhe.jurvey.identity.schema.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppUserRepository extends JpaRepository<AppUser,String> {
}
