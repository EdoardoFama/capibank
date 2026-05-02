package com.bancodigital.backend.controller;

import com.bancodigital.backend.dto.ContaResponse;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.service.ContaService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/contas")
public class ContaController {

    private final ContaService contaService;

    public ContaController(ContaService contaService) {
        this.contaService = contaService;
    }

    @GetMapping("/me")
    public ResponseEntity<List<ContaResponse>> minhasContas(@AuthenticationPrincipal User user) {
        List<ContaResponse> contas = contaService.listarContasDoUsuario(user)
                .stream()
                .map(ContaResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(contas);
    }

    @PostMapping("/poupanca")
    public ResponseEntity<ContaResponse> criarPoupanca(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                ContaResponse.fromEntity(contaService.criarContaPoupanca(user))
        );
    }
}
