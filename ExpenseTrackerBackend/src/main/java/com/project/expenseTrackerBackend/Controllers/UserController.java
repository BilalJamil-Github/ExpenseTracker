package com.project.expenseTrackerBackend.Controllers;
import com.project.expenseTrackerBackend.Models.User;
import com.project.expenseTrackerBackend.Security.JWTUtil;
import com.project.expenseTrackerBackend.Services.UserService;
import org.apache.tomcat.util.http.parser.Cookie;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.web.servlet.server.Session;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    @Autowired
   private UserService UserService;

    @Autowired
    private JWTUtil jwtUtil;

     @PostMapping("/login")
     public ResponseEntity<? extends Object> login(@RequestBody Map<String , String> req){
         String username = req.get("username");
         String password = req.get("password");

        Optional<User> isLogin =  UserService.logIn(username, password);
        if(isLogin.isPresent()){
            User user = isLogin.get();
            String token = jwtUtil.generateToken(user.getUsername(), user.getId());
            return ResponseEntity.ok(Map.of(
                    "token" , token,
                    "username" , user.getUsername(),
                    "userid", user.getId()

            ));
        }
         return ResponseEntity.status(401).body("Invalid credentials");
     }


     @PostMapping("/register")
     public ResponseEntity<? extends Object> register(@RequestBody User user){
         boolean success = UserService.signUp(user);
         if(success){
           return ResponseEntity.ok(Map.of(
                   "success", true
           ));
         }
         return  ResponseEntity.status(401).body("Invalid credentials");
     }




}
