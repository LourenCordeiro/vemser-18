package desafio01;

import java.math.BigDecimal;

public class ProdutoDigital extends Produto {
    private static final BigDecimal TAXA_DOWNLOAD = new BigDecimal("0.05");
    private final BigDecimal tamanhoArquivoMB;

    public ProdutoDigital(String nome, BigDecimal precoBase, BigDecimal tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public BigDecimal getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public BigDecimal calcularTaxaDownload() {
        return getTamanhoArquivoMB().multiply(TAXA_DOWNLOAD);
    }

    @Override       //Sobrescrevedo o método abstrato
    public BigDecimal calcularPrecoFinal() {
        return arredondar(getPrecoBase().add(calcularTaxaDownload()));  //Usa o método .add() que vem do bigdecimal para somar
    }

}
