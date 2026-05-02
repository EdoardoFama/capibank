package com.bancodigital.backend.dto;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.TipoConta;
import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContaResponse {
    private Long id;
    private String numero;
    private String agencia;
    private BigDecimal saldo;
    private TipoConta tipo;

    public static ContaResponse fromEntity(Conta conta) {
        return ContaResponse.builder()
                .id(conta.getId())
                .numero(conta.getNumero())
                .agencia(conta.getAgencia())
                .saldo(conta.getSaldo())
                .tipo(conta.getTipo())
                .build();
    }
}
