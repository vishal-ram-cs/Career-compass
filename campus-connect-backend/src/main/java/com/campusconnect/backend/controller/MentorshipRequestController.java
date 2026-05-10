package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.MentorshipRequest;
import com.campusconnect.backend.model.RequestStatus;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.MentorshipRequestRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/requests")
public class MentorshipRequestController {

    @Autowired
    private MentorshipRequestRepository requestRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/create")
    public ResponseEntity<?> createRequest(@RequestBody MentorshipRequest requestDetails) {
        Optional<User> student = userRepository.findById(requestDetails.getStudent().getId());
        Optional<User> alumni = userRepository.findById(requestDetails.getAlumni().getId());

        if (student.isPresent() && alumni.isPresent()) {
            MentorshipRequest request = new MentorshipRequest();
            request.setStudent(student.get());
            request.setAlumni(alumni.get());
            request.setMessage(requestDetails.getMessage());
            request.setLink(requestDetails.getLink());
            request.setStatus(RequestStatus.PENDING);

            requestRepository.save(request);
            return ResponseEntity.ok(request);
        }

        return ResponseEntity.badRequest().body("Student or Alumni not found");
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<MentorshipRequest>> getRequestsForStudent(@PathVariable Long studentId) {
        Optional<User> student = userRepository.findById(studentId);
        if (student.isPresent()) {
            List<MentorshipRequest> requests = requestRepository.findByStudent(student.get());
            return ResponseEntity.ok(requests);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/alumni/{alumniId}")
    public ResponseEntity<List<MentorshipRequest>> getRequestsForAlumni(@PathVariable Long alumniId) {
        Optional<User> alumni = userRepository.findById(alumniId);
        if (alumni.isPresent()) {
            List<MentorshipRequest> requests = requestRepository.findByAlumni(alumni.get());
            return ResponseEntity.ok(requests);
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<?> updateRequestStatus(@PathVariable Long requestId, @RequestParam RequestStatus status) {
        Optional<MentorshipRequest> optionalRequest = requestRepository.findById(requestId);

        if (optionalRequest.isPresent()) {
            MentorshipRequest request = optionalRequest.get();
            request.setStatus(status);
            requestRepository.save(request);
            return ResponseEntity.ok(request);
        }
        return ResponseEntity.notFound().build();
    }
}
