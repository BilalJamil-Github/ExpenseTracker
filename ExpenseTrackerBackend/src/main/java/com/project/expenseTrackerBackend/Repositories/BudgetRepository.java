package com.project.expenseTrackerBackend.Repositories;

import com.project.expenseTrackerBackend.Models.Budget;
import com.project.expenseTrackerBackend.Models.Expense;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends MongoRepository<Budget, String> {
    List<Budget> findAllByUserId(String userId);

    Optional<Budget> findByCategory(String category);
}
