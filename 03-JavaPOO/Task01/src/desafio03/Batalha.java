package desafio03;
import java.util.Random;

public class Batalha {
    public static void main(String[] args) {

        Guerreiro guerreiro = new Guerreiro("Kitsume", 180,20, 30);
        Mago mago = new Mago ("Gadalf", 102, 18, 60);
        Arqueiro arqueiro = new Arqueiro("Légolas", 75, 28, new Random());

        System.out.println("<===> INÍCIO DA SIMULAÇÃO DE BATALHA <===>");

        System.out.println("\n  -------------- ROUND 1 --------------  ");
        mago.atacar(guerreiro);
        System.out.println("Vida atual de " + guerreiro.getNome() + ": " + guerreiro.getVida());

        System.out.println("\n  ------------- ROUND 2 --------------  ");
        arqueiro.atacar(mago);
        System.out.println("Vida atual de " + mago.getNome() + ": " + mago.getVida());

        System.out.println("\n  ------------- ROUND 3 -------------  ");
        guerreiro.atacar(arqueiro);
        System.out.println("Vida atual de " + arqueiro.getNome() + ": " + arqueiro.getVida());
    }
}
