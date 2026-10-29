package desafio03;
import java.util.Random;

class Arqueiro extends Personagem{
    private Random random = new Random();

    public Arqueiro(String nome, int nivel, int vida, Random random) {
        super(nome, nivel, vida);
        this.random = random;
    }
    //overrider de ataque crítico baseado em chance aleatória
    public void atacar(Personagem alvo) {
        int dano = 12 *getNivel();
        boolean critico = random.nextDouble() < 0.3; // 30% de chances de acertos críticos

        if (critico) {
            dano *= 2;
            System.out.println("ACERTO CRÍTICO! " + getNome() + " dispara flecha enfeitiçada em " +alvo.getNome() + " causando Dano Crítico: " + dano + "!");
        } else {
            System.out.println(getNome() + " dispara flecha em " + alvo.getNome() + " causando " + dano + " de dano.");
        }
        alvo.receberDano(dano);
    }
}
