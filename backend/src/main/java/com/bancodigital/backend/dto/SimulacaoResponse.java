package com.bancodigital.backend.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SimulacaoResponse {
    private BigDecimal saldoAtual;
    private int meses;
    private BigDecimal saldoEstimado;
    private BigDecimal rendimentoTotal;
    private String taxa;
}
