package com.bancodigital.backend.dto;

import com.bancodigital.backend.entity.Cartao;
import com.bancodigital.backend.entity.StatusCartao;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * DTO retornado APENAS no momento da criacao do cartao.
 * Contem o numero completo e o CVV - dados sensiveis.
 * Nas demais consultas, sempre usar CartaoResponse (mascarado).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartaoCompletoResponse {
    private Long id;
    private String numero;
    private String cvv;
    private LocalDate validade;
    private String nomeImpresso;
    private BigDecimal limite;
    private StatusCartao status;
    private String aviso;

    public static CartaoCompletoResponse fromEntity(Cartao cartao) {
        return CartaoCompletoResponse.builder()
                .id(cartao.getId())
                .numero(cartao.getNumero())
                .cvv(cartao.getCvv())
                .validade(cartao.getValidade())
                .nomeImpresso(cartao.getNomeImpresso())
                .limite(cartao.getLimite())
                .status(cartao.getStatus())
                .aviso("ATENCAO: Anote o numero e CVV agora. Nas proximas consultas serao mascarados.")
                .build();
    }
}
