package com.bancodigital.backend.dto;

import com.bancodigital.backend.entity.Conta;
import com.bancodigital.backend.entity.TipoTransacao;
import com.bancodigital.backend.entity.Transacao;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransacaoResponse {
    private Long id;
    private TipoTransacao tipo;
    private BigDecimal valor;
    private String numeroContaOrigem;
    private String numeroContaDestino;
    private String descricao;
    private LocalDateTime dataHora;

    public static TransacaoResponse fromEntity(Transacao t) {
        Conta origem = t.getContaOrigem();
        Conta destino = t.getContaDestino();
        return TransacaoResponse.builder()
                .id(t.getId())
                .tipo(t.getTipo())
                .valor(t.getValor())
                .numeroContaOrigem(origem != null ? origem.getNumero() : null)
                .numeroContaDestino(destino != null ? destino.getNumero() : null)
                .descricao(t.getDescricao())
                .dataHora(t.getDataHora())
                .build();
    }
}
