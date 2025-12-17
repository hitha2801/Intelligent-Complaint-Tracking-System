package com.example.demo.serviceimpl;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository repo;

    public UserServiceImpl(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public User createUser(User user) {
        user.setRole(user.getRole().toUpperCase());
        return repo.save(user);
    }

    @Override
    public User getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public List<User> getAgents() {
        return repo.findByRole("AGENT");
    }
    
    @Override
    public Optional<User> findByEmail(String email) {
        return repo.findByEmail(email);
    }


    @Override
    public User updateUser(Long id, User data) {
        User u = getById(id);
        u.setName(data.getName());
        u.setEmail(data.getEmail());
        u.setPassword(data.getPassword());
        u.setRole(data.getRole().toUpperCase());
        return repo.save(u);
    }

    @Override
    public void deleteUser(Long id) {
        repo.deleteById(id);
    }

    @Override
    public User login(String email, String password) {
        User user = repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid Email"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid Password");
        }
        return user;
    }
}
