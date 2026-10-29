package desafio06;

public class IngressoVip extends Ingresso{
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVip(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double precoTotal = getPrecoBase() + this.valorCamarote;
        if (this.temOpenBar) {
            precoTotal += 250.0;   //Estabeleci taxa fica para o open bar
        }
        return precoTotal;
    }
}
