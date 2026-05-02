package com.bancodigital.backend.service;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.TipoConta;
import com.bancodigital.backend.entity.TipoTransacao;
import com.bancodigital.backend.entity.Transacao;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.ContaRepository;
import com.bancodigital.backend.repository.TransacaoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class PoupancaService {

    private static final Logger log = LoggerFactory.getLogger(PoupancaService.class);

    /** Taxa de rendimento mensal: 0,5% (poupanca tradicional brasileira aproximada) */
    public static final BigDecimal TAXA_MENSAL = new BigDecimal("0.005");

    private final ContaRepository contaRepository;
    private final TransacaoRepository transacaoRepository;

    public PoupancaService(ContaRepository contaRepository,
                           TransacaoRepository transacaoRepository) {
        this.contaRepository = contaRepository;
        this.transacaoRepository = transacaoRepository;
    }

    /**
     * Job agendado: roda no dia 1 de cada mes, as 03:00 da manha.
     * Cron: segundo minuto hora dia mes dia-da-semana
     * Para fins didaticos, voce pode mudar para "0 *\/2 * * * *" para rodar a cada 2 minutos.
     */
    @Scheduled(cron = "0 0 3 1 * *")
    @Transactional
    public void aplicarRendimentoMensalAutomatico() {
        log.info("Iniciando aplicacao de rendimento mensal automatica...");
        int contasAtualizadas = aplicarRendimentoEmTodasPoupancas();
        log.info("Rendimento aplicado em {} contas poupanca.", contasAtualizadas);
    }

    /**
     * Endpoint manual para aplicar rendimento - util para testes
     * sem precisar esperar o proximo mes.
     */
    @Transactional
    public int aplicarRendimentoEmTodasPoupancas() {
        List<Conta> poupancas = contaRepository.findAll().stream()
                .filter(c -> c.getTipo() == TipoConta.POUPANCA)
                .filter(c -> c.getSaldo().compareTo(BigDecimal.ZERO) > 0)
                .toList();

        for (Conta poupanca : poupancas) {
            BigDecimal rendimento = poupanca.getSaldo()
                    .multiply(TAXA_MENSAL)
                    .setScale(2, RoundingMode.HALF_EVEN);

            if (rendimento.compareTo(BigDecimal.ZERO) <= 0) continue;

            poupanca.setSaldo(poupanca.getSaldo().add(rendimento));
            contaRepository.save(poupanca);

            Transacao t = Transacao.builder()
                    .tipo(TipoTransacao.RENDIMENTO)
                    .valor(rendimento)
                    .contaDestino(poupanca)
                    .descricao("Rendimento mensal de poupanca (0,5%)")
                    .build();
            transacaoRepository.save(t);
        }

        return poupancas.size();
    }

    /**
     * Simula quanto a poupanca renderia em N meses, com juros compostos.
     * Nao altera saldo - so calcula.
     */
    public BigDecimal simularRendimento(Long contaId, int meses, User userLogado) {
        Conta conta = contaRepository.findById(contaId)
                .orElseThrow(() -> new RuntimeException("Conta nao encontrada"));

        if (!conta.getUser().getId().equals(userLogado.getId())) {
            throw new RuntimeException("Esta conta nao pertence ao usuario logado");
        }

        if (conta.getTipo() != TipoConta.POUPANCA) {
            throw new RuntimeException("Apenas contas poupanca rendem juros");
        }

        if (meses < 1 || meses > 360) {
            throw new RuntimeException("Periodo deve ser entre 1 e 360 meses");
        }

        // Juros compostos: M = C * (1 + i)^t
        BigDecimal saldo = conta.getSaldo();
        BigDecimal fator = BigDecimal.ONE.add(TAXA_MENSAL);

        for (int i = 0; i < meses; i++) {
            saldo = saldo.multiply(fator);
        }

        return saldo.setScale(2, RoundingMode.HALF_EVEN);
    }
}
