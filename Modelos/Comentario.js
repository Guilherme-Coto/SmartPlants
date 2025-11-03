export class Comentario{
    constructor(id, id_utilizador, id_publicacao, conteudo){
        this.id = id;
        this.id_utilizador = id_utilizador;
        this.id_publicacao = id_publicacao;
        this.conteudo = conteudo;        
    }

    getComentador(){
        return this.id_utilizador;
    }

    getPublicacao(){
        return this.id_publicacao;
    }
}