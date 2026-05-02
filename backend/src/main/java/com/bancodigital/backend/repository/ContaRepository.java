package com.bancodigital.backend.repository;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ContaRepository extends JpaRepository<Conta, Long> {
    List<Conta> findByUser(User user);
    Optional<Conta> findByNumero(String numero);
    boolean existsByNumero(String numero);
}
