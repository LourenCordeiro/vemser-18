package desafio04;

public class ContaCorrente extends ContaBancaria{
    private final double limiteCHequeEspecial;

    public ContaCorrente(String titular, String numeroConta, double saldoInicial, double limiteCHequeEspecial) {
        super(titular, numeroConta, saldoInicial);
        if (limiteCHequeEspecial < 0) {
            throw new IllegalArgumentException("Você não possui limite para uso em Cheque Especial");
        }
        this.limiteCHequeEspecial = limiteCHequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        validarValor(valor);
        validarSaldo(valor);
        if (getSaldo() - valor < -limiteCHequeEspecial) {
            throw new IllegalArgumentException("Saldo para Cheque Especial insuficiente!");
        }
        super.sacar(valor);
    }
    public double getSaldoDisponivel() {
        return getSaldo() + limiteCHequeEspecial;
    }
    public double getLimiteCHequeEspecial() {
        return limiteCHequeEspecial;
    }
}
