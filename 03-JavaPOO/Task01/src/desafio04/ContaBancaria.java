package desafio04;

import java.math.BigDecimal;

public abstract class ContaBancaria {
    private final String titular;
    private final String numeroConta;
    protected double saldo;

    public ContaBancaria(String titular, String numeroConta, double saldoInicial) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldoInicial;
    }

    public String getTitular() {
        return titular;
    }

    public String getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }
    public void depositar(double valor) {
        validarValor(valor);
        saldo += valor;
    }
    public void sacar(double valor) {
        validarValor(valor);
        validarSaldo(valor);
        saldo -= valor;
    }

    //Métodos protegidos só vão ser usado peça classe mãe ou subclasses (método de validação)
    // primeiro validar o valor para saque e deposito tm que ser positivo
    protected void validarValor(double valor) {
        if (valor <= 0) {
            throw new IllegalArgumentException("O valor deve ser maior que zero");
        }
    }
    //segundo
    protected void validarSaldo(double valor) {
        if (valor > saldo) {
            throw new IllegalArgumentException("Voce não tem saldo suficiente!");
        }
    }
}

