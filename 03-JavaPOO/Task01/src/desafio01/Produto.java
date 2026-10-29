package desafio01;

import java.math.BigDecimal;    //realiza operações matemáticas relacionadas a preços e com números decimais, evitando problemas com arredondameto.
import java.math.RoundingMode;      //Define a regra de arredondamento

public abstract class Produto {
    //Atributos de classe, usando private para encapsulamento e o final para tornar imutável
    private final String nome;
    private final BigDecimal precoBase;

    protected Produto(String nome, BigDecimal precoBase) {  //Construtor protegido, as subclasses chamam através do super
        //Atributos de classe e parâmetros (poderia criar validações)
        this.nome = nome;
        this.precoBase = precoBase;
    }
    // Os dois método getters que vão da acesso aos atributos privados
    public String getNome() {
        return nome;
    }

    public BigDecimal getPrecoBase() {
        return precoBase;
    }
    // é o método abstrato, e as subclasses são obrigadas a implementar
    public abstract BigDecimal calcularPrecoFinal();

    protected BigDecimal arredondar(BigDecimal valor) {
        return valor.setScale(2, RoundingMode.HALF_UP);
    }
}
