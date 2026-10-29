package desafio02;

public class Veiculo {

    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }
    // Método polimórfico, exigindo que as subclasses implementem a regra de cálculo de imposto
    public double calcularImposto() {
        return this.precoBase * 0.03; // 3% do preço base como padrão
    }
    public void exibirDados() {
        System.out.printf(getMarca(),getModelo(), getAnoFabricacao(),getPrecoBase());
    }
}
