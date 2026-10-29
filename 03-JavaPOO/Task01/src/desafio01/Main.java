package desafio01;

import java.math.BigDecimal;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Criei a lista de nome carrinho para adicionar os produtos
        List<Produto> carrinho = List.of(
                new ProdutoFisico("TV LCD 55 polegadas", new BigDecimal("5899.90"),
                        new BigDecimal("16.5"), new BigDecimal("5.20")),
                new ProdutoDigital("Curso de Java Completo", new BigDecimal("27.00"),
                        new BigDecimal("500")),
                new ProdutoPromocional("Livro: Tudo Sobre JAVA!", new BigDecimal("159.90"),
                        new BigDecimal("15"))
        );

        BigDecimal totalDoPedido = BigDecimal.ZERO;   // inicializa a variável acumuladora a partir do zero

        for (Produto produto : carrinho) {  //percorre os itens salvando na lista
            BigDecimal precoFinal = produto.calcularPrecoFinal();
            System.out.println(produto.getNome()+ " Base: R$ " + produto.getPrecoBase() + " Final: R$ " + precoFinal);
            totalDoPedido = totalDoPedido.add(precoFinal);
        }
        System.out.println("Total do pedido: R$ "+ totalDoPedido);
    }
}
