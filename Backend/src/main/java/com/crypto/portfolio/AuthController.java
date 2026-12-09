package com.crypto.portfolio;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/signup")
    public Map<String, String> signup(@RequestBody User user) {
        Map<String, String> response = new HashMap<>();

        try {
            Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

            if (existingUser.isPresent()) {
                response.put("message", "User already exists");
                return response;
            }

            user.setPassword(passwordEncoder.encode(user.getPassword()));
            userRepository.save(user);

            response.put("message", "Registration successful");
            return response;

        } catch (Exception e) {
            e.printStackTrace();
            response.put("message", e.getMessage());
            return response;
        }
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {
        Map<String, String> response = new HashMap<>();

        try {
            Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

            if (existingUser.isEmpty()) {
                response.put("message", "User not found");
                return response;
            }

            User dbUser = existingUser.get();

            if (passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
                String token = jwtUtil.generateToken(dbUser.getEmail());

                response.put("token", token);
                response.put("message", "Login successful");
                return response;
            }

            response.put("message", "Wrong password");
            return response;

        } catch (Exception e) {
            e.printStackTrace();
            response.put("message", e.getMessage());
            return response;
        }
    }
}