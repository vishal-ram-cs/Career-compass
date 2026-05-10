package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.MentorshipRequest;
import com.campusconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MentorshipRequestRepository extends JpaRepository<MentorshipRequest, Long> {
    List<MentorshipRequest> findByStudent(User student);
    List<MentorshipRequest> findByAlumni(User alumni);
}
