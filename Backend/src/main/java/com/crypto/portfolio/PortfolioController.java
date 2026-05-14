package com.crypto.portfolio;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/portfolio")
public class PortfolioController {

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // ===============================
    // ADD CRYPTO (User Specific)
    // ===============================
    @PostMapping("/add")
    public String addCrypto(
            @RequestBody Portfolio portfolio,
            @RequestHeader("Authorization") String authHeader
    ) {

        // Remove "Bearer "
        String token = authHeader.substring(7);

        // Extract email from JWT
        String email = jwtUtil.extractEmail(token);

        // Get user from DB
        User user = userRepository.findByEmail(email).orElseThrow();

        // Link portfolio to user
        portfolio.setUser(user);

        portfolioRepository.save(portfolio);

        return "Crypto added successfully!";
    }

    // ===============================
    // GET USER PORTFOLIO
    // ===============================
    @GetMapping("/all")
    public List<Portfolio> getUserPortfolio(
            @RequestHeader("Authorization") String authHeader
    ) {

        String token = authHeader.substring(7);

        String email = jwtUtil.extractEmail(token);

        User user = userRepository.findByEmail(email).orElseThrow();

        return portfolioRepository.findByUser(user);
    }
}