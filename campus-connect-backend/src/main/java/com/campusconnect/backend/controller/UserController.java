package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/alumni")
    public ResponseEntity<List<User>> getAllAlumni() {
        List<User> alumni = userRepository.findByRole(Role.ALUMNI);
        return ResponseEntity.ok(alumni);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserProfile(@PathVariable Long id) {
        Optional<User> user = userRepository.findById(id);
        if (user.isPresent()) {
            return ResponseEntity.ok(user.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUserProfile(@PathVariable Long id, @RequestBody User userDetails) {
        Optional<User> optionalUser = userRepository.findById(id);
        if (!optionalUser.isPresent()) {
            return ResponseEntity.notFound().build();
        }

        User user = optionalUser.get();
        // Update fields
        user.setName(userDetails.getName());
        user.setBio(userDetails.getBio());
        user.setCompany(userDetails.getCompany());
        user.setRoleTitle(userDetails.getRoleTitle());
        user.setMajor(userDetails.getMajor());
        user.setGraduationYear(userDetails.getGraduationYear());

        userRepository.save(user);

        return ResponseEntity.ok(user);
    }
}
