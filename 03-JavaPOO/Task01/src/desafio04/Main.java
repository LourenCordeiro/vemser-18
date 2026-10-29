package desafio04;

public class Main {

    public static void main(String[] args) {
        System.out.println(" **** Testando Conta Corrente **** ");
        ContaCorrente cc = new ContaCorrente("João", "59-001", 1300.0, 200.0);
        cc.sacar(450.0);
        System.out.println("Saldo atual ContaCorrente: R$ " + cc.getSaldo());

        System.out.println("\n**** Testando Conta Poupança **** ");
        ContaPoupanca cp = new ContaPoupanca("Maria", "59-001", 1500.0);
        cp.valorRendimento(1.0);
        System.out.println("Saldo após rendimento: R$ " + cp.getSaldo());

        try {
            cp.sacar(600.0);
        } catch (IllegalArgumentException e) {
            System.out.println("Erro capturado: " + e.getMessage());
        }
    }
}
