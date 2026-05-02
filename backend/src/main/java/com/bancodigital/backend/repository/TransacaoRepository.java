package com.bancodigital.backend.repository;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    @Query("SELECT t FROM Transacao t " +
           "WHERE t.contaOrigem = :conta OR t.contaDestino = :conta " +
           "ORDER BY t.dataHora DESC")
    List<Transacao> findExtratoByConta(@Param("conta") Conta conta);
}
