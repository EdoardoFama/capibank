package com.bancodigital.backend.service;

import com.bancodigital.backend.dto.AuthResponse;
import com.bancodigital.backend.dto.LoginRequest;
import com.bancodigital.backend.dto.RegisterRequest;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.UserRepository;
import com.bancodigital.backend.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final ContaService contaService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil,
                       ContaService contaService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.contaService = contaService;
    }

    @Transactional
    public AuthResponse registrar(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email ja cadastrado");
        if (userRepository.existsByCpf(req.getCpf()))
            throw new RuntimeException("CPF ja cadastrado");

        User user = User.builder()
                .nomeCompleto(req.getNomeCompleto())
                .cpf(req.getCpf())
                .email(req.getEmail())
                .senha(passwordEncoder.encode(req.getSenha()))
                .build();

        userRepository.save(user);

        // Cria automaticamente uma conta corrente para o novo usuario
        contaService.criarContaCorrente(user);

        return AuthResponse.builder()
                .token(jwtUtil.gerarToken(user.getEmail()))
                .nomeCompleto(user.getNomeCompleto())
                .email(user.getEmail())
                .build();
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Credenciais invalidas"));

        if (!passwordEncoder.matches(req.getSenha(), user.getSenha()))
            throw new RuntimeException("Credenciais invalidas");

        return AuthResponse.builder()
                .token(jwtUtil.gerarToken(user.getEmail()))
                .nomeCompleto(user.getNomeCompleto())
                .email(user.getEmail())
                .build();
    }
}
