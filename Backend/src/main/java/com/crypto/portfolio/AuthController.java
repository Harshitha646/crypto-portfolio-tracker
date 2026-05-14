package com.crypto.portfolio;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")   // IMPORTANT for frontend
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    // ========================
    // SIGNUP
    // ========================
    @PostMapping("/signup")
    public Map<String, String> signup(@RequestBody User user) {

        Map<String, String> response = new HashMap<>();

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            response.put("message", "Email already registered!");
            return response;
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);

        response.put("message", "Signup successful!");
        return response;
    }


    // ========================
    // LOGIN (FIXED)
    // ========================
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {

        Map<String, String> response = new HashMap<>();

        Optional<User> foundUser = userRepository.findByEmail(user.getEmail());

        if (foundUser.isPresent()) {

            User dbUser = foundUser.get();

            if (passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {

                // ✅ REAL JWT TOKEN
                String token = jwtUtil.generateToken(dbUser.getEmail());

                response.put("message", "Login successful");
                response.put("token", token);

                return response;
            }
        }

        response.put("message", "Invalid credentials");
        return response;
    }
}