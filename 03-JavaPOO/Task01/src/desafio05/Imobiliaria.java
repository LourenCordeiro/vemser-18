package desafio05;

import java.util.Scanner;

public class Imobiliaria {
    public static void main (String[] args) {
        Scanner scanner = new Scanner(System.in);
        //vetor solicitado no enunciado
        Imovel[] produto = new Imovel[2];

        System.out.println(" ***** CADASTRO DE IMÓVEIS PARA VENDA ***** ");

        for (int i = 0; i < produto.length; i++) {
            System.out.println("\n --->> Imóvel " + (i + 1) + " <<--- ");
            System.out.println("Escolha o tipo de Imovel = [1] - APARTAMENTO  OU   [2] - CASA: " );
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área Total: ");
            double areaTotal = scanner.nextDouble();

            System.out.print("Valor Base do Aluguel: ");
            double valorBaseAluguel = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int numeroAndar = scanner.nextInt();

                System.out.print("Valor do condomínio (R$): ");
                double valorCondominio = scanner.nextDouble();

                produto[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);

            } else if (tipo == 2) {
                System.out.print("Tamanho do Quintal(m²): ");
                double tamanhoQuintal = scanner.nextDouble();

                System.out.print("Possui piscina? [True/False]: ");
                boolean possuiPiscina = scanner.nextBoolean();

                produto[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, possuiPiscina);
            } else {
                System.out.println("Opção escolhida é inválida! Iniciar cadastro de Imóvl padrão.");
            }
        }
        System.out.println("=============================================");
        System.out.println(" ***** RELATÓRIO FINAL DO PRODUTO ***** ");
        System.out.println("=============================================");

        for (int i = 0; i < produto.length; i++) {
            System.out.println("\n --->> Imóvel ##" + (i + 1));
            System.out.println("Tipo: " + produto[i].getClass().getSimpleName());
            System.out.println("Endereço: " + produto[i].getEndereco());
            System.out.println("Área Total: " + produto[i].getAreaTotal() + " m²");

            //visualização do método polimórfico
            System.out.printf("Valor total da Locação: R$ %.2f%n", produto[i].calcularValorTotalLocacao());
            System.out.printf("------------------------------------------");
        }
        scanner.close();
    }
}
