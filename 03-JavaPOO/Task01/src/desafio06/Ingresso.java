package desafio06;
import java.util.ArrayList;
import java.util.Scanner;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }
    public double calcularPrecoFinal() {
        return this.precoBase;
    }
}
