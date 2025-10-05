package com.project.expenseTrackerBackend.Repositories;

import com.project.expenseTrackerBackend.Models.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByUsername(String username);


}
