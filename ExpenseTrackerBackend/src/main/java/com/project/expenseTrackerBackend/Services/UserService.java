package com.project.expenseTrackerBackend.Services;

import com.project.expenseTrackerBackend.Models.User;
import com.project.expenseTrackerBackend.Repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;


@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }




    public boolean signUp(User user) {
        try {
            if (userRepository.findByUsername(user.getUsername()).isPresent()) {
                System.out.println("Signup failed: Username already exists -> " + user.getUsername());
                return false;
            }

            String rawPassword = user.getPassword();
            String hashedPassword = passwordEncoder.encode(rawPassword);
            user.setPassword(hashedPassword);

            // Save user
            userRepository.save(user);
            System.out.println("Signup success: User created -> " + user.getUsername());
            return true;
        } catch (Exception e) {
            System.out.println("Signup error: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }


    public Optional<User> logIn(String username , String password){
        Optional<User> user = userRepository.findByUsername(username);
        if (user.isPresent()) {
            String hashedPassword = user.get().getPassword();
            boolean matches = passwordEncoder.matches(password , hashedPassword);
            if(matches){
                return user;
            }
        }
        return Optional.empty();
    }

}
