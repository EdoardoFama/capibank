package com.bancodigital.backend.controller;

import com.bancodigital.backend.dto.DepositoRequest;
import com.bancodigital.backend.dto.TransacaoResponse;
import com.bancodigital.backend.dto.TransferenciaRequest;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.service.TransacaoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class TransacaoController {

    private final TransacaoService transacaoService;

    public TransacaoController(TransacaoService transacaoService) {
        this.transacaoService = transacaoService;
    }

    @PostMapping("/depositos")
    public ResponseEntity<TransacaoResponse> depositar(
            @Valid @RequestBody DepositoRequest req,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                TransacaoResponse.fromEntity(transacaoService.depositar(req, user))
        );
    }

    @PostMapping("/transferencias")
    public ResponseEntity<TransacaoResponse> transferir(
            @Valid @RequestBody TransferenciaRequest req,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                TransacaoResponse.fromEntity(transacaoService.transferir(req, user))
        );
    }

    @GetMapping("/extrato/{contaId}")
    public ResponseEntity<List<TransacaoResponse>> extrato(
            @PathVariable Long contaId,
            @AuthenticationPrincipal User user) {
        List<TransacaoResponse> transacoes = transacaoService.extrato(contaId, user)
                .stream()
                .map(TransacaoResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(transacoes);
    }
}
