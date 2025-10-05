package com.project.expenseTrackerBackend.Repositories;

import com.project.expenseTrackerBackend.Models.Expense;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends MongoRepository<Expense , String> {
    List<Expense> findAllByUserId(String userId);
}
