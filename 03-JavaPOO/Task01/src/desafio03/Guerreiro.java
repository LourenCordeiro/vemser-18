package desafio03;

class Guerreiro extends Personagem {
    private int armaduraExtra;

    public Guerreiro(String nome, int nivel, int vida, int armaduraExtra) {
        super(nome, nivel, vida);
        this.armaduraExtra = armaduraExtra;
    }

    @Override
    public void receberDano(int dano) {
        int danoReal = dano - this.armaduraExtra;
        if (danoReal < 0) {
            danoReal = 0; // Armadura absorve tudo
        }
        System.out.println(getNome() + " usa sua armadura e reduz o dano recebido em " + this.armaduraExtra + " pontos!");
        super.receberDano(danoReal); // Chama a validação da superclasse (protegendo a vida)
    }
}
