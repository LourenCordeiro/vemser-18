package desafio01;
import java.math.BigDecimal;

public class ProdutoFisico extends Produto {
    private final BigDecimal peso;
    private final BigDecimal taxaFrete;

    public ProdutoFisico( String nome, BigDecimal precoBase, BigDecimal peso, BigDecimal taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    public BigDecimal getPeso() {
        return peso;
    }

    public BigDecimal getTaxaFrete() {
        return taxaFrete;
    }

    public BigDecimal calcularFrete() {
        return getPeso().multiply(getTaxaFrete());
    }

    @Override       //Sobrescrevedo o método abstrato
    public BigDecimal calcularPrecoFinal() {
        return arredondar(getPrecoBase().add(calcularFrete()));  //Usa o método .add() que vem do bigdecimal para somar
    }
}
