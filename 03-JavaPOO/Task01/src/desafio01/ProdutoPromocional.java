package desafio01;

import java.math.BigDecimal;

public class ProdutoPromocional extends Produto {

    private static final BigDecimal DESCONTO_PROMOCIONAL = new BigDecimal("20");
    private final BigDecimal percentualDesconto;

    public ProdutoPromocional(String nome, BigDecimal precoBase, BigDecimal percentualDesconto) {
        super(nome, precoBase);
        this.percentualDesconto = percentualDesconto;
    }

    public BigDecimal getPercentualDesconto() {
        return percentualDesconto;
    }

    public BigDecimal calcularDesconto() {
        return getPrecoBase().multiply(getPercentualDesconto()).divide(DESCONTO_PROMOCIONAL);
    }
    @Override
    public BigDecimal calcularPrecoFinal() {
        return arredondar(getPrecoBase().subtract(calcularDesconto()));
    }
}
