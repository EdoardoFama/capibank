package com.bancodigital.backend.service;

import com.bancodigital.backend.dto.DepositoRequest;
import com.bancodigital.backend.dto.TransferenciaRequest;
import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.TipoTransacao;
import com.bancodigital.backend.entity.Transacao;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.ContaRepository;
import com.bancodigital.backend.repository.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class TransacaoService {

    private final ContaRepository contaRepository;
    private final TransacaoRepository transacaoRepository;

    public TransacaoService(ContaRepository contaRepository,
                            TransacaoRepository transacaoRepository) {
        this.contaRepository = contaRepository;
        this.transacaoRepository = transacaoRepository;
    }

    @Transactional
    public Transacao depositar(DepositoRequest req, User userLogado) {
        Conta conta = contaRepository.findById(req.getContaId())
                .orElseThrow(() -> new RuntimeException("Conta nao encontrada"));

        validarDono(conta, userLogado);

        conta.setSaldo(conta.getSaldo().add(req.getValor()));
        contaRepository.save(conta);

        Transacao t = Transacao.builder()
                .tipo(TipoTransacao.DEPOSITO)
                .valor(req.getValor())
                .contaDestino(conta)
                .descricao("Deposito em conta")
                .build();

        return transacaoRepository.save(t);
    }

    @Transactional
    public Transacao transferir(TransferenciaRequest req, User userLogado) {
        Conta origem = contaRepository.findById(req.getContaOrigemId())
                .orElseThrow(() -> new RuntimeException("Conta origem nao encontrada"));

        validarDono(origem, userLogado);

        Conta destino = contaRepository.findByNumero(req.getNumeroContaDestino())
                .orElseThrow(() -> new RuntimeException("Conta destino nao encontrada"));

        if (origem.getId().equals(destino.getId())) {
            throw new RuntimeException("Nao e possivel transferir para a mesma conta");
        }

        if (origem.getSaldo().compareTo(req.getValor()) < 0) {
            throw new RuntimeException("Saldo insuficiente");
        }

        // debita da origem
        origem.setSaldo(origem.getSaldo().subtract(req.getValor()));
        contaRepository.save(origem);

        // credita no destino
        destino.setSaldo(destino.getSaldo().add(req.getValor()));
        contaRepository.save(destino);

        // registra transacao para origem (saida)
        Transacao tEnviada = Transacao.builder()
                .tipo(TipoTransacao.TRANSFERENCIA_ENVIADA)
                .valor(req.getValor())
                .contaOrigem(origem)
                .contaDestino(destino)
                .descricao(req.getDescricao() != null ? req.getDescricao() : "Transferencia")
                .build();
        transacaoRepository.save(tEnviada);

        // registra transacao para destino (entrada)
        Transacao tRecebida = Transacao.builder()
                .tipo(TipoTransacao.TRANSFERENCIA_RECEBIDA)
                .valor(req.getValor())
                .contaOrigem(origem)
                .contaDestino(destino)
                .descricao(req.getDescricao() != null ? req.getDescricao() : "Transferencia")
                .build();
        transacaoRepository.save(tRecebida);

        return tEnviada;
    }

    public List<Transacao> extrato(Long contaId, User userLogado) {
        Conta conta = contaRepository.findById(contaId)
                .orElseThrow(() -> new RuntimeException("Conta nao encontrada"));

        validarDono(conta, userLogado);

        return transacaoRepository.findExtratoByConta(conta);
    }

    private void validarDono(Conta conta, User user) {
        if (!conta.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Esta conta nao pertence ao usuario logado");
        }
    }
}
