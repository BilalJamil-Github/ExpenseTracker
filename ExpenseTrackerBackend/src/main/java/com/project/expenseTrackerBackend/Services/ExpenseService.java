package com.project.expenseTrackerBackend.Services;

import com.project.expenseTrackerBackend.Models.Expense;
import com.project.expenseTrackerBackend.Repositories.ExpenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    @Autowired
    public  ExpenseService(ExpenseRepository expenseRepository){

        this.expenseRepository = expenseRepository;
    }

    public Expense addExpense(String userId , Expense expense){
           expense.setUserId(userId);
           return expenseRepository.save(expense);
    }

    public Optional<Expense> updateExpense(String id , Expense upadtedExpense){
        return expenseRepository.findById(id)
                .map(expense -> {
                    expense.setAmount(upadtedExpense.getAmount());
                    expense.setDate(upadtedExpense.getDate());
                    expense.setCategory(upadtedExpense.getCategory());
                    expense.setTitle(upadtedExpense.getTitle());
                    return expense;
                });
    }

    public boolean deleteExpense(String id){
        expenseRepository.deleteById(id);
        return true;
    }

    public List<Expense> getAllExpense(String userId){
         return expenseRepository.findAllByUserId(userId);
    }

}
