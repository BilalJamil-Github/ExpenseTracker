package com.project.expenseTrackerBackend.Models;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.time.LocalDate;
import java.util.Date;

@Document("budgets")
@AllArgsConstructor
@Getter
@Setter
public class Budget {
    @Id
    private String id;
    private String userId;
    private String category;
    private double limitAmount;
    private double spentAmount;
    private String month;


    public Budget() {}
}

