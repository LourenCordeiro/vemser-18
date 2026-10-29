package desafio02;

public class Carro extends Veiculo {

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double pecoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, pecoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.04;             // 2% para carros
        if (temArCondicionado) {
            imposto += 110.0;                       // Adicional de imposto por ter ar-condicionado
        }
        return imposto;
    }
    @Override
    public void exibirDados() {
        super.exibirDados();
        System.out.printf(" Tipo: Carro  /  Portas:   / Ar-condiconado: ", getQuantidadePortas(), isTemArCondicionado() ? "Sim" : "Não");
    }
}
