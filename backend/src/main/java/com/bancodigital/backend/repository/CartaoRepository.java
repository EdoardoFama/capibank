package com.bancodigital.backend.repository;

import com.bancodigital.backend.entity.Cartao;
import com.bancodigital.backend.entity.Conta;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CartaoRepository extends JpaRepository<Cartao, Long> {
    List<Cartao> findByConta(Conta conta);
    boolean existsByNumero(String numero);
}
