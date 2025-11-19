export class Mensagem{
    constructor(id, id_utilizador, id_recetor, conteudo){
        this.id = id;
        this.id_utilizador = id_utilizador;
        this.id_recetor = id_recetor;
        this.conteudo = conteudo;
    }

    /* Funções que retornam quem enviou e quem recebeu as mensagens através do id */

    getEmissor(){
        return this.id_utilizador;
    }
    
    getRecetor(){
        return this.id_recetor;
    } 
}