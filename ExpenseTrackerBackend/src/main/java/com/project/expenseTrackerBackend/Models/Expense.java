package com.project.expenseTrackerBackend.Models;

import java.time.Instant;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Document("expense")
@AllArgsConstructor
@Getter
@Setter
public class Expense {
    @Id
    private String id;
    private String userId;
    private String title;
    private String category;
    private double amount;
    private Instant date;

    public Expense() {}


}
