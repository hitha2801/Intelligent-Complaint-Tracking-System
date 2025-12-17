package com.example.demo.service;

import com.example.demo.model.User;

import java.util.List;
import java.util.Optional;
public interface UserService {
    User createUser(User user);
    User getById(Long id);
    List<User> getAgents();
    User updateUser(Long id, User user);
    void deleteUser(Long id);

    User login(String email, String password);
	Optional<User> findByEmail(String email);
}

