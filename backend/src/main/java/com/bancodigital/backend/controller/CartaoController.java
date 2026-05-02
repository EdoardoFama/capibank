package com.bancodigital.backend.controller;

import com.bancodigital.backend.dto.CartaoCompletoResponse;
import com.bancodigital.backend.dto.CartaoResponse;
import com.bancodigital.backend.dto.CriarCartaoRequest;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.service.CartaoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cartoes")
public class CartaoController {

    private final CartaoService cartaoService;

    public CartaoController(CartaoService cartaoService) {
        this.cartaoService = cartaoService;
    }

    @PostMapping
    public ResponseEntity<CartaoCompletoResponse> criar(
            @Valid @RequestBody CriarCartaoRequest req,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                CartaoCompletoResponse.fromEntity(cartaoService.criar(req, user))
        );
    }

    @GetMapping("/conta/{contaId}")
    public ResponseEntity<List<CartaoResponse>> listarPorConta(
            @PathVariable Long contaId,
            @AuthenticationPrincipal User user) {
        List<CartaoResponse> cartoes = cartaoService.listarPorConta(contaId, user)
                .stream()
                .map(CartaoResponse::fromEntity)
                .toList();
        return ResponseEntity.ok(cartoes);
    }

    @PostMapping("/{cartaoId}/bloquear")
    public ResponseEntity<CartaoResponse> bloquear(
            @PathVariable Long cartaoId,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                CartaoResponse.fromEntity(cartaoService.bloquear(cartaoId, user))
        );
    }

    @PostMapping("/{cartaoId}/desbloquear")
    public ResponseEntity<CartaoResponse> desbloquear(
            @PathVariable Long cartaoId,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(
                CartaoResponse.fromEntity(cartaoService.desbloquear(cartaoId, user))
        );
    }

    @DeleteMapping("/{cartaoId}")
    public ResponseEntity<Void> cancelar(
            @PathVariable Long cartaoId,
            @AuthenticationPrincipal User user) {
        cartaoService.cancelar(cartaoId, user);
        return ResponseEntity.noContent().build();
    }
}
