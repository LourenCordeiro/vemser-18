package desafio03;

import java.util.Random;
import java.util.List;

class Personagem {

    private String nome;
    private int nivel;
    private int vida;

    public Personagem(String nome, int nivel, int vida) {
        this.nome = nome;
        this.nivel = nivel;
        this.vida = vida;
    }

    public String getNome() {
        return nome;
    }

    public int getNivel() {
        return nivel;
    }

    public int getVida() {
        return vida;
    }
    public boolean estaVivo() {
        return vida > 0;
    }

    //Regra de ouro: encapsulamento para validar caso a vida chegue em zero
    public void receberDano(int dano) {
        if (dano <= 0) {
            return;
        }
        if (!estaVivo()) {
            System.out.println(nome + ", you are DEAD!");
            return;
        }
        vida -= dano;
        if (vida <= 0) {
            vida = 0;   // Não fica negativo chegou em 0, morreu
            System.out.println(nome + " recebeu " + dano + " de dano e foi derrotado!");
        } else {
            System.out.println(nome + " recebeu " + dano + " de dano. Resta: " + vida + " de vida!");
        }
    }
    // Método de ataque vai ser o override das subclasses
    public void atacar(Personagem alvo) {
        if (!estaVivo()) {
            System.out.println(nome + " não pode atacar: Você perdeu!.");
            return;
        }
        int dano = nivel * 10;
        System.out.println(nome + " ataca " + alvo.getNome() + "!");
        alvo.receberDano(dano);
    }
}
