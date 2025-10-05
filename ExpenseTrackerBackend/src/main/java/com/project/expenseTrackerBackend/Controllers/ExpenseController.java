package com.project.expenseTrackerBackend.Controllers;


import com.project.expenseTrackerBackend.Models.Expense;
import com.project.expenseTrackerBackend.Services.ExpenseService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/expense")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    @PostMapping("/postExpense")
        public ResponseEntity<Expense> addExpense(@RequestBody Expense expense){
            Authentication Authentication = SecurityContextHolder.getContext().getAuthentication();
            String username = Authentication.getName();
            String userId = Authentication.getDetails().toString();
            expense.setUserId(userId);
            Expense savedExpense = expenseService.addExpense(userId,  expense);
            return ResponseEntity.ok(savedExpense);
        }

     @GetMapping("/getAllExpense/{userId}")
      public ResponseEntity<List<Expense>> getAllExpense(@PathVariable String userId){
         List<Expense> Expenses =  expenseService.getAllExpense(userId);
         return ResponseEntity.ok(Expenses);
     }

    @PutMapping("/updateExpense/{expenseId}")
        public ResponseEntity<Expense> updateExpense(@RequestBody Expense expense ,@PathVariable String expenseid){
         Authentication Authentication = SecurityContextHolder.getContext().getAuthentication();
         String userName = Authentication.getName();
        if(!userName.isEmpty()){
            Optional<Expense> updatedExpense = expenseService.updateExpense(expenseid , expense);
            if(updatedExpense.isPresent()){
                return ResponseEntity.ok(updatedExpense.get());
            }
        }
          return ResponseEntity.notFound().build();
       }

    @DeleteMapping("/deleteExpense/{expenseId}")
      public ResponseEntity<Boolean> deleteExpense(@PathVariable String expenseId){
        Authentication Authentication = SecurityContextHolder.getContext().getAuthentication();

        String userId = Authentication.getName();
        Boolean delete = expenseService.deleteExpense(expenseId);
        if (delete) {
            return ResponseEntity.ok(true);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

}
