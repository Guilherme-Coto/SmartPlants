export class Publicacao{
    constructor(id, id_utilizador, titulo, conteudo, likes){
        this.id = id;
        this.id_utilizador = id_utilizador;
        this.titulo = titulo;
        this.conteudo = conteudo;
        this.likes = likes;
    }

    aumentarLike(){
        this.likes++;
    }

    diminuiLike(){
        this.likes--;
    }
}