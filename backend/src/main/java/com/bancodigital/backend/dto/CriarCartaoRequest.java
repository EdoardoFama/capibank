package com.bancodigital.backend.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CriarCartaoRequest {

    @NotNull
    private Long contaId;

    @NotNull
    @DecimalMin(value = "100.00", message = "O limite minimo e R$ 100,00")
    private BigDecimal limite;
}
