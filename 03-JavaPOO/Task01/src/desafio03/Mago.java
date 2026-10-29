package desafio03;

class Mago extends Personagem{
    private int mana;

    public Mago(String nome, int nivel, int vida, int mana) {
        super(nome, nivel, vida);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    @Override
    public void atacar(Personagem alvo) {
        if (this.mana >= 15) {
            this.mana -= 15;
            int danoMagico = 25 *getNivel();
            System.out.println(getNome() + " lança uma esfera de Mana em " + alvo.getNome() + " causando " + danoMagico + " de dano! (Mana restante: " + this.mana + ")");
            alvo.receberDano(danoMagico);
        } else {
            System.out.println(getNome() + " está sem mana, com isso, desfere um golpe mínimo com o cajado!");
            super.atacar(alvo);
        }
    }
}
