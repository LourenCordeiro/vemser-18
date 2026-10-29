package desafio06;
import java.util.Scanner;
import java.util.ArrayList;


public class Main {
    public static void main(String[] rgs) {
        Scanner scanner = new Scanner(System.in);

        ArrayList<Ingresso> listaIngresso = new ArrayList<>();

        int tipo;
        System.out.println(" ***** SISTEMA DE COMPRA DE INGRESSOS ***** ");

        do {
            System.out.println("\n --->> Selecione o tipo de ingresso <<--- ");
            System.out.println("1 - Ingresso Padrão/Normal");
            System.out.println("2 - Ingresso VIP");
            System.out.println("3 - Ingresso Meia-Entrada");
            System.out.println("0 - Finalizar cadastros e exibir relatório");
            System.out.print("Opção: ");
            tipo = scanner.nextInt();
            scanner.nextLine();

            if (tipo == 0) {
                break;
            }

            System.out.print("Nome do evento: ");
            String nomeEvento = scanner.nextLine();

            System.out.println("Preço Base(R$): ");
            double precoBase = scanner.nextDouble();
            scanner.nextLine();

            if (tipo == 1) {
                listaIngresso.add(new Ingresso(nomeEvento, precoBase));
                System.out.println("-> Ingresso Padrão cadastrado com sucesso!");

            } else if (tipo == 2) {
                System.out.print("Valor adicional do Camarote (RS): ");
                double valorCamarote = scanner.nextDouble();

                System.out.print("Possui Open Bar? [True/False]: ");
                boolean temOpenbar = scanner.nextBoolean();
                scanner.nextLine();

                listaIngresso.add(new IngressoVip(nomeEvento, precoBase, valorCamarote, temOpenbar));
                System.out.println("-> Ingresso VIP cadastrado com sucesso!");

            } else if (tipo == 3) {
                System.out.print("Documento Comprobatório (Aceito: RG e Carteira de Estudante):  ");
                String documentoComprobatorio = scanner.nextLine();

                System.out.print("Percentual de desconto (ex: 0.5 para 50%): ");
                double percentualDesconto = scanner.nextDouble();
                scanner.nextLine();

                listaIngresso.add(new IngressoMeia(nomeEvento, precoBase, documentoComprobatorio, percentualDesconto));
                System.out.println("-> Ingresso TIPO MEIA ENTRADA cadastrado com sucesso!");
            } else {
                System.out.println("OPÇÃO INVÁLIDA! TENTE NOVAMENTE!");
            }
        } while (true);
        System.out.println("\n\n-----------------------------------------");
        System.out.println(" ***** RESUMO DE VENDAS DE INGRESSOS ***** ");
        System.out.println("-----------------------------------------");

        if (listaIngresso.isEmpty()) {
            System.out.println(" Lista de cadastro zerada!");
        } else {
            int quantidadeIngresso = 1;

            for (Ingresso ing : listaIngresso) {
                System.out.println("\n####  Ingresso #### --> " + quantidadeIngresso++);
                System.out.println("Tipo: " + ing.getClass().getSimpleName());
                System.out.println("Evento: " + ing.getNomeEvento());
                System.out.println("Preço Base: R$ " + ing.getPrecoBase());

                System.out.printf("Preço Final: R$ %.2f%n", ing.calcularPrecoFinal());
                System.out.println("----------------------------------------");
            }
        }
        scanner.close();
    }
}
