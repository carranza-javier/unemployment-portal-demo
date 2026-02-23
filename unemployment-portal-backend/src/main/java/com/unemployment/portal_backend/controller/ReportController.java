package com.unemployment.portal_backend.controller;

import com.unemployment.portal_backend.dto.MonthlyReportDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:4200")
public class ReportController {
    
    private static final String UPLOAD_DIR = "uploads/";
    
    @PostMapping
    public ResponseEntity<Map<String, Object>> submitReport(
            @RequestParam("fullName") String fullName,
            @RequestParam("avsNumber") String avsNumber,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("reportMonth") String reportMonth,
            @RequestParam("applicationsCount") Integer applicationsCount,
            @RequestParam("companies") String companies,
            @RequestParam("availableFullMonth") Boolean availableFullMonth,
            @RequestParam(value = "unavailabilityReason", required = false) String unavailabilityReason,
            @RequestParam(value = "additionalComments", required = false) String additionalComments,
            @RequestParam("files") MultipartFile[] files
    ) {
        
        try {
            // Create upload directory if it doesn't exist
            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            // Save files
            for (MultipartFile file : files) {
                if (!file.isEmpty()) {
                    String filename = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                    Path filePath = uploadPath.resolve(filename);
                    Files.write(filePath, file.getBytes());
                    System.out.println("File saved: " + filename);
                }
            }
            
            // Log received data
            System.out.println("=== Monthly Report Received ===");
            System.out.println("Full Name: " + fullName);
            System.out.println("AVS Number: " + avsNumber);
            System.out.println("Email: " + email);
            System.out.println("Phone: " + phone);
            System.out.println("Report Month: " + reportMonth);
            System.out.println("Applications Count: " + applicationsCount);
            System.out.println("Companies: " + companies);
            System.out.println("Available Full Month: " + availableFullMonth);
            System.out.println("Unavailability Reason: " + unavailabilityReason);
            System.out.println("Additional Comments: " + additionalComments);
            System.out.println("Files uploaded: " + files.length);
            System.out.println("===============================");
            
            // Prepare response
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Report submitted successfully");
            response.put("timestamp", LocalDateTime.now());
            response.put("reportMonth", reportMonth);
            response.put("filesUploaded", files.length);
            response.put("status", "SUCCESS");
            
            return ResponseEntity.ok(response);
            
        } catch (IOException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("message", "Error processing report");
            errorResponse.put("error", e.getMessage());
            errorResponse.put("status", "ERROR");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(errorResponse);
        }
    }
}