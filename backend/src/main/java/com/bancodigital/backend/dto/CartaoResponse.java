package com.bancodigital.backend.dto;

import com.bancodigital.backend.entity.Cartao;
import com.bancodigital.backend.entity.StatusCartao;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartaoResponse {
    private Long id;
    private String numeroMascarado;
    private LocalDate validade;
    private String nomeImpresso;
    private BigDecimal limite;
    private StatusCartao status;
    private String numeroConta;

    public static CartaoResponse fromEntity(Cartao cartao) {
        String numeroCompleto = cartao.getNumero();
        // mostra apenas os 4 ultimos digitos: **** **** **** 1234
        String mascarado = "**** **** **** " + numeroCompleto.substring(12);

        return CartaoResponse.builder()
                .id(cartao.getId())
                .numeroMascarado(mascarado)
                .validade(cartao.getValidade())
                .nomeImpresso(cartao.getNomeImpresso())
                .limite(cartao.getLimite())
                .status(cartao.getStatus())
                .numeroConta(cartao.getConta().getNumero())
                .build();
    }
}
