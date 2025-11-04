export class Publicacao{
    constructor(id, id_utilizador, titulo, conteudo){
        this.id = id;
        this.id_utilizador = id_utilizador;
        this.titulo = titulo;
        this.conteudo = conteudo;
        this.likes = 0;
        this.dislike = 0;
    }

    /* Métodos que aumenta e diminuem os likes e dislikes */

    aumentarLike(){ this.likes++; }

    diminuiLike(){ this.likes--; }

    aumentarDislike(){ this.dislike++; }

    diminuiDislike(){ this.dislike--; }
}