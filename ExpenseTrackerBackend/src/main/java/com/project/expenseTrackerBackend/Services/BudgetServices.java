package com.project.expenseTrackerBackend.Services;

import com.project.expenseTrackerBackend.Models.Budget;
import com.project.expenseTrackerBackend.Repositories.BudgetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;


@Service
public class BudgetServices {

    private final BudgetRepository budgetRepository;


   @Autowired
   public BudgetServices(BudgetRepository budgetRepository){
         this.budgetRepository = budgetRepository;
    }

   public Budget createBudget(Budget budget , String userId){
         budget.setUserId(userId);
         return budgetRepository.save(budget);
   }


    public Optional<Budget> updateBudget(Budget budget, String userId, String budgetId) {
        return budgetRepository.findById(budgetId).map(existing -> {
            if (existing.getUserId().equals(userId)) {
                existing.setCategory(budget.getCategory());
                existing.setLimitAmount(budget.getLimitAmount());
                existing.setSpentAmount(budget.getSpentAmount());
                existing.setMonth(budget.getMonth());
                return budgetRepository.save(existing);
            }
            return null;
        });
    }

    public Optional<Budget> updateBudgetLimits(String Category, String userId, double amount) {
        return budgetRepository.findByCategory(Category).map(existing -> {
            if (existing.getUserId().equals(userId)) {
                existing.setSpentAmount(existing.getSpentAmount() + amount);
                return budgetRepository.save(existing);
            }
            return null;
        });
    }

    public Boolean deleteBudget(String userId , String BudgetId){
        List<Budget> budgets =budgetRepository.findAllByUserId(userId);
        for(Budget budget : budgets){
            if(budget.getId().equals(BudgetId)){
                budgetRepository.deleteById(BudgetId);
            }
        }
           return false;
    }

    public List<Budget> getAllBudgetofUser(String userId){
       return budgetRepository.findAllByUserId(userId);
    }

}
