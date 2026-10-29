package desafio04;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, String numeroConta, double saldoInicial) {
        super(titular, numeroConta, saldoInicial);
    }

    @Override
    public void sacar(double valor) {
        validarValor(valor);
        validarSaldo(valor);
        if (valor > getSaldo()) {
            throw new IllegalArgumentException("Poupança com Saldo Insuiciente");
        }
        super.sacar(valor);
    }
    public void valorRendimento(double taxa) {
        if (taxa <= 0) {
            throw new IllegalArgumentException("A taxa deve ser maior que zero");
        }
        double rendimento = getSaldo() * taxa;   //Base de taxa para cálculo do rendimento
        if (rendimento > 0) {
            depositar(rendimento);
        }
    }
}
