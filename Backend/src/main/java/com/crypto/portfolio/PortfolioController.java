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

    @PostMapping("/add")
    public String addCrypto(
            @RequestBody Portfolio portfolio,
            @RequestHeader("Authorization") String authHeader
    ) {
        try {
            String token = authHeader.substring(7);

            String email = jwtUtil.extractEmail(token);

            User user = userRepository.findByEmail(email).orElseThrow();

            portfolio.setUser(user);

            portfolioRepository.save(portfolio);

            return "SUCCESS";
        } catch (Exception e) {
            e.printStackTrace();
            return "ERROR: " + e.getMessage();
        }
    }

    @GetMapping("/all")
    public List<Portfolio> getUserPortfolio(
            @RequestHeader("Authorization") String authHeader
    ) {
        try {
            String token = authHeader.substring(7);

            String email = jwtUtil.extractEmail(token);

            User user = userRepository.findByEmail(email).orElseThrow();

            return portfolioRepository.findByUser(user);

        } catch (Exception e) {
            e.printStackTrace();
            return List.of();
        }
    }
}