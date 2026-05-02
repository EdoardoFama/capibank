package com.bancodigital.backend.service;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.TipoConta;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.ContaRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Random;

@Service
public class ContaService {

    private final ContaRepository contaRepository;
    private final Random random = new Random();

    public ContaService(ContaRepository contaRepository) {
        this.contaRepository = contaRepository;
    }

    public Conta criarContaCorrente(User user) {
        Conta conta = Conta.builder()
                .user(user)
                .numero(gerarNumeroUnico())
                .agencia("0001")
                .saldo(BigDecimal.ZERO)
                .tipo(TipoConta.CORRENTE)
                .build();
        return contaRepository.save(conta);
    }

    public Conta criarContaPoupanca(User user) {
        boolean jaTemPoupanca = contaRepository.findByUser(user).stream()
                .anyMatch(c -> c.getTipo() == TipoConta.POUPANCA);
        if (jaTemPoupanca) {
            throw new RuntimeException("Voce ja possui uma conta poupanca");
        }

        Conta conta = Conta.builder()
                .user(user)
                .numero(gerarNumeroUnico())
                .agencia("0001")
                .saldo(BigDecimal.ZERO)
                .tipo(TipoConta.POUPANCA)
                .build();
        return contaRepository.save(conta);
    }

    public List<Conta> listarContasDoUsuario(User user) {
        return contaRepository.findByUser(user);
    }

    private String gerarNumeroUnico() {
        String numero;
        do {
            int n = 10000000 + random.nextInt(89999999);
            numero = String.valueOf(n);
        } while (contaRepository.existsByNumero(numero));
        return numero;
    }
}
