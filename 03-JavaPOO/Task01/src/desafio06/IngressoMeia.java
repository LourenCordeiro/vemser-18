package desafio06;

public class IngressoMeia extends Ingresso {
    private String documentosComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentosComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentosComprobatorio = documentosComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentosComprobatorio() {
        return documentosComprobatorio;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - (getPrecoBase() * percentualDesconto);
    }
}
