package desafio02;
import java.util.Scanner;


// Classe que vai executa o Scanner e Array
public class SistemaFrota {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        //Criação do vetor igual ao enunciado
        Veiculo[] frota = new Veiculo[2];

        System.out.println(" *** Sistema de Gestão de Frota ***");

        //for para preencher o array com os dados do user
        for (int i = 0; i < frota.length; i++) {
            System.out.println("\nCadastro de Veículo" + (i + 1) + " de " + frota.length);
            System.out.print("Escolha o tipo (1 -> Carro ou 2 -> Caminhão): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();     //limpa o buffer do teclado

            System.out.print("Digite a marca: ");
            String marca = scanner.nextLine();
            System.out.print("Digite o modelo: ");
            String modelo = scanner.nextLine();
            System.out.print("Digite o Ano de Fabricação: ");
            int ano = scanner.nextInt();
            System.out.print("Digite o preço Base(R$): ");
            double preco = scanner.nextDouble();

            // Se a resposta for carro entra na condição
            if (tipo == 1) {
                System.out.print("Quantidade de portas: ");
                int portas = scanner.nextInt();
                System.out.print("Possui ar-condiconado? [True/False]: ");
                boolean arCondicionado = scanner.nextBoolean();

                //Armazenando as informação da instância Carro na posição
                frota[i] = new Carro(marca, modelo, ano, preco, portas, arCondicionado);
            } else {
                System.out.print("Capacidade de carga em toneladas: ");
                double carga = scanner.nextDouble();
                System.out.print("Quantidade de eixo: ");
                double eixos = scanner.nextDouble();

                //Armazenando as informação da instância Caminhão na posição
                frota[i] = new Caminhao(marca, modelo, ano, preco, carga, (int) eixos);
            }
        }
        //For para execução do método polimórfico
        System.out.println("===== RELATÓRIO DE PREÇO BASE E IMPOSTOS =====");
        for (int i = 0; i < frota.length; i++) {
            Veiculo v = frota[i];
            System.out.println("\nVeículo [" + (i + 1) + "] - " + v.getMarca() + " " + v.getModelo() + " (" + v.getAnoFabricacao() + ")");
            System.out.println("Preço Base: R$ " + v.getPrecoBase());

            // Chamando o método polimórfico calcularImposto()
            System.out.printf("Imposto calculado: R$ %.2f\n", v.calcularImposto());

        }
        scanner.close();
    }
}

