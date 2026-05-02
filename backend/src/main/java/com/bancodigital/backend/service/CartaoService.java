package com.bancodigital.backend.service;

import com.bancodigital.backend.dto.CriarCartaoRequest;
import com.bancodigital.backend.entity.Cartao;
import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.StatusCartao;
import com.bancodigital.backend.entity.TipoConta;
import com.bancodigital.backend.entity.User;
import com.bancodigital.backend.repository.CartaoRepository;
import com.bancodigital.backend.repository.ContaRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;

@Service
public class CartaoService {

    private final CartaoRepository cartaoRepository;
    private final ContaRepository contaRepository;
    private final Random random = new Random();

    public CartaoService(CartaoRepository cartaoRepository,
                         ContaRepository contaRepository) {
        this.cartaoRepository = cartaoRepository;
        this.contaRepository = contaRepository;
    }

    public Cartao criar(CriarCartaoRequest req, User userLogado) {
        Conta conta = contaRepository.findById(req.getContaId())
                .orElseThrow(() -> new RuntimeException("Conta nao encontrada"));

        validarDono(conta, userLogado);

        if (conta.getTipo() != TipoConta.CORRENTE) {
            throw new RuntimeException("Cartoes virtuais so podem ser emitidos para conta corrente");
        }

        Cartao cartao = Cartao.builder()
                .numero(gerarNumeroUnico())
                .cvv(gerarCvv())
                .validade(LocalDate.now().plusYears(5))
                .nomeImpresso(userLogado.getNomeCompleto().toUpperCase())
                .limite(req.getLimite())
                .conta(conta)
                .status(StatusCartao.ATIVO)
                .build();

        return cartaoRepository.save(cartao);
    }

    public List<Cartao> listarPorConta(Long contaId, User userLogado) {
        Conta conta = contaRepository.findById(contaId)
                .orElseThrow(() -> new RuntimeException("Conta nao encontrada"));

        validarDono(conta, userLogado);

        return cartaoRepository.findByConta(conta);
    }

    public Cartao bloquear(Long cartaoId, User userLogado) {
        Cartao cartao = buscarCartaoDoUsuario(cartaoId, userLogado);

        if (cartao.getStatus() == StatusCartao.CANCELADO) {
            throw new RuntimeException("Cartao ja foi cancelado");
        }

        cartao.setStatus(StatusCartao.BLOQUEADO);
        return cartaoRepository.save(cartao);
    }

    public Cartao desbloquear(Long cartaoId, User userLogado) {
        Cartao cartao = buscarCartaoDoUsuario(cartaoId, userLogado);

        if (cartao.getStatus() == StatusCartao.CANCELADO) {
            throw new RuntimeException("Cartao cancelado nao pode ser desbloqueado");
        }

        cartao.setStatus(StatusCartao.ATIVO);
        return cartaoRepository.save(cartao);
    }

    public void cancelar(Long cartaoId, User userLogado) {
        Cartao cartao = buscarCartaoDoUsuario(cartaoId, userLogado);
        cartao.setStatus(StatusCartao.CANCELADO);
        cartaoRepository.save(cartao);
    }

    private Cartao buscarCartaoDoUsuario(Long cartaoId, User userLogado) {
        Cartao cartao = cartaoRepository.findById(cartaoId)
                .orElseThrow(() -> new RuntimeException("Cartao nao encontrado"));

        if (!cartao.getConta().getUser().getId().equals(userLogado.getId())) {
            throw new RuntimeException("Este cartao nao pertence ao usuario logado");
        }

        return cartao;
    }

    private void validarDono(Conta conta, User user) {
        if (!conta.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Esta conta nao pertence ao usuario logado");
        }
    }

    private String gerarNumeroUnico() {
        String numero;
        do {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 16; i++) {
                sb.append(random.nextInt(10));
            }
            numero = sb.toString();
        } while (cartaoRepository.existsByNumero(numero));
        return numero;
    }

    private String gerarCvv() {
        int cvv = 100 + random.nextInt(900);
        return String.valueOf(cvv);
    }
}
