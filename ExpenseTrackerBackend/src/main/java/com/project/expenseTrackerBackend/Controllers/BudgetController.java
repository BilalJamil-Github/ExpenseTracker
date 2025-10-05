package com.project.expenseTrackerBackend.Controllers;

import com.project.expenseTrackerBackend.Models.Budget;
import com.project.expenseTrackerBackend.Services.BudgetServices;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;


@RestController
@RequestMapping("/api/budget")
public class BudgetController {
    private final BudgetServices budgetService;

    public BudgetController(BudgetServices budgetService) {
        this.budgetService = budgetService;
    }

    @PostMapping("/postBudget")
    public ResponseEntity<Budget> addBudget(@RequestBody Budget budget) {
        Authentication Authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = Authentication.getName();
        String userId = Authentication.getDetails().toString();
        budget.setUserId(userId);
        Budget savedBudget = budgetService.createBudget(budget, userId);
        return ResponseEntity.ok(savedBudget);
    }

    @PutMapping("/updateBudget/{budgetId}")
    public ResponseEntity<Budget> updateBudget(@RequestBody Budget budget, @PathVariable String budgetId) {
        Authentication Authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = Authentication.getName();
        String userId = Authentication.getDetails().toString();

        if (!username.isEmpty()) {
            Optional<Budget> updatedBudget = budgetService.updateBudget(budget, userId, budgetId);
            if (updatedBudget.isPresent()) {
                return ResponseEntity.ok(updatedBudget.get());
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/deleteBudget/{budgetId}")
    public ResponseEntity<Boolean> deleteBudget(@PathVariable String budgetId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        String username = authentication.getName();
        String userId = authentication.getDetails().toString();

        if (username != null && !username.isEmpty()) {
            Boolean deleted = budgetService.deleteBudget(userId, budgetId);
            if (deleted) {
                return ResponseEntity.ok(true);
            } else {
                return ResponseEntity.notFound().build();
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @GetMapping("/getAllBudget/{userId}")
    public ResponseEntity<List<Budget>> getAllBudget(@PathVariable String userId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        if (username != null && !username.isEmpty()) {
            List<Budget> AllBudget = budgetService.getAllBudgetofUser(userId);
            if (!AllBudget.isEmpty()) {
                return ResponseEntity.ok(AllBudget);
            }

        }
        return ResponseEntity.notFound().build();
    }

    /// /// here

    @PostMapping("/updateBudgetLimit/{userId}")
    public ResponseEntity<Budget> updateBudgetLimit(
            @PathVariable String userId,
            @RequestBody Map<String, Object> payload) {

        String category = payload.get("category").toString();
        double amount = Double.parseDouble(payload.get("amount").toString());

        Optional<Budget> updatedBudget = budgetService.updateBudgetLimits(category, userId, amount);

        if (updatedBudget.isPresent()) {
            return ResponseEntity.ok(updatedBudget.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

}

