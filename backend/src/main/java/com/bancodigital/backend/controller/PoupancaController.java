package com.bancodigital.backend.controller;

import com.bancodigital.backend.dto.SimulacaoResponse;
import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.ContaRepository;
import com.bancodigital.backend.service.PoupancaService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/poupanca")
public class PoupancaController {

    private final PoupancaService poupancaService;
    private final ContaRepository contaRepository;

    public PoupancaController(PoupancaService poupancaService,
                              ContaRepository contaRepository) {
        this.poupancaService = poupancaService;
        this.contaRepository = contaRepository;
    }

    /**
     * Endpoint manual para aplicar rendimento em todas as poupancas.
     * Em producao seria restrito a admin. Aqui esta liberado para fins didaticos.
     */
    @PostMapping("/aplicar-rendimento")
    public ResponseEntity<Map<String, Object>> aplicarRendimentoManual() {
        int qtd = poupancaService.aplicarRendimentoEmTodasPoupancas();
        return ResponseEntity.ok(Map.of(
                "mensagem", "Rendimento aplicado com sucesso",
                "contasAtualizadas", qtd
        ));
    }

    @GetMapping("/simular/{contaId}")
    public ResponseEntity<SimulacaoResponse> simular(
            @PathVariable Long contaId,
            @RequestParam(defaultValue = "12") int meses,
            @AuthenticationPrincipal User user) {

        BigDecimal saldoEstimado = poupancaService.simularRendimento(contaId, meses, user);

        Conta conta = contaRepository.findById(contaId).orElseThrow();
        BigDecimal saldoAtual = conta.getSaldo();
        BigDecimal rendimento = saldoEstimado.subtract(saldoAtual);

        return ResponseEntity.ok(SimulacaoResponse.builder()
                .saldoAtual(saldoAtual)
                .meses(meses)
                .saldoEstimado(saldoEstimado)
                .rendimentoTotal(rendimento)
                .taxa("0,5% ao mes (juros compostos)")
                .build());
    }
}
